import {
  CanActivate,
  ExecutionContext,
  Injectable,
  SetMetadata,
  UnauthorizedException,
  ForbiddenException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { SupabaseService } from "./supabase.service";

export const ROLES_KEY = "roles";
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private supabase: SupabaseService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles || requiredRoles.length === 0) return true;

    const req = context.switchToHttp().getRequest();
    const authHeader: string | undefined = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
    if (!token || !this.supabase.admin) {
      throw new UnauthorizedException("Missing bearer token");
    }

    const { data: userRes, error } = await this.supabase.admin.auth.getUser(token);
    if (error || !userRes.user) {
      throw new UnauthorizedException("Invalid session token");
    }

    const { data: profile } = await this.supabase.admin
      .from("profiles")
      .select("role, is_active")
      .eq("id", userRes.user.id)
      .single();

    if (!profile?.is_active || !requiredRoles.includes(profile.role)) {
      throw new ForbiddenException("Insufficient hospital role permissions");
    }

    req.user = { id: userRes.user.id, role: profile.role };
    return true;
  }
}
