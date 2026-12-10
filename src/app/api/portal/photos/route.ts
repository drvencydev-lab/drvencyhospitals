import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "DB not configured" }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createAdminSupabaseClient();
  if (!admin) {
    return NextResponse.json({ error: "Storage unavailable" }, { status: 503 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const target = String(formData.get("target") || "");
    const petId = String(formData.get("pet_id") || "");

    if (!file) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, or WebP images are allowed." },
        { status: 400 }
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds 5MB limit." },
        { status: 400 }
      );
    }
    if (!["pet", "parent", "family"].includes(target)) {
      return NextResponse.json({ error: "Invalid photo target" }, { status: 400 });
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const storagePath = `portal/${user.id}/${target}-${Date.now()}-${safeName}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadErr } = await admin.storage
      .from("public-media")
      .upload(storagePath, buffer, { contentType: file.type, upsert: true });

    if (uploadErr) {
      return NextResponse.json({ error: uploadErr.message }, { status: 500 });
    }

    const { data: pub } = admin.storage
      .from("public-media")
      .getPublicUrl(storagePath);
    const publicUrl = pub.publicUrl;

    if (target === "pet") {
      if (!petId) {
        return NextResponse.json({ error: "pet_id is required" }, { status: 400 });
      }
      const { error: petErr } = await admin
        .from("pets")
        .update({ photo_url: publicUrl })
        .eq("id", petId)
        .eq("owner_id", user.id);
      if (petErr) {
        return NextResponse.json({ error: petErr.message }, { status: 400 });
      }
    } else if (target === "parent") {
      const { error: profErr } = await admin
        .from("profiles")
        .update({ avatar_url: publicUrl })
        .eq("id", user.id);
      if (profErr) {
        return NextResponse.json({ error: profErr.message }, { status: 400 });
      }
    } else if (target === "family") {
      const { error: metaErr } = await admin.auth.admin.updateUserById(user.id, {
        user_metadata: {
          ...(user.user_metadata ?? {}),
          family_photo_url: publicUrl,
        },
      });
      if (metaErr) {
        return NextResponse.json({ error: metaErr.message }, { status: 400 });
      }
    }

    return NextResponse.json({ ok: true, url: publicUrl });
  } catch {
    return NextResponse.json({ error: "Upload failed" }, { status: 400 });
  }
}
