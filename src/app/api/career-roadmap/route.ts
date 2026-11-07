import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized", progress: [] },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const careerPath = searchParams.get("careerPath");

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let query = (supabase.from("career_roadmap_progress") as any)
      .select("*")
      .eq("user_id", user.id);

    if (careerPath) {
      query = query.eq("career_path", careerPath).maybeSingle();
    }

    const { data, error } = await query;

    if (error) {
      // If table doesn't exist yet (PGRST205), graceful fallback
      if (error.code === "PGRST205" || error.message?.includes("does not exist")) {
        return NextResponse.json({
          success: true,
          tableReady: false,
          progress: careerPath ? null : [],
        });
      }
      console.warn("Error fetching roadmap progress:", error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      tableReady: true,
      progress: data,
    });
  } catch (err: unknown) {
    console.error("GET /api/career-roadmap error:", err);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { careerPath, completedTasks, lastActivePhase } = body;

    if (!careerPath || typeof careerPath !== "string") {
      return NextResponse.json(
        { success: false, error: "careerPath is required" },
        { status: 400 }
      );
    }

    const tasksArray = Array.isArray(completedTasks) ? completedTasks : [];

    // Upsert user's roadmap progress
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase.from("career_roadmap_progress") as any)
      .upsert(
        {
          user_id: user.id,
          career_path: careerPath,
          completed_tasks: tasksArray,
          last_active_phase: lastActivePhase || null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,career_path" }
      )
      .select()
      .maybeSingle();

    if (error) {
      if (error.code === "PGRST205" || error.message?.includes("does not exist")) {
        return NextResponse.json({
          success: true,
          tableReady: false,
          fallback: true,
          message: "Database table pending migration. Progress preserved in local state.",
        });
      }
      console.error("Upsert roadmap progress error:", error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      tableReady: true,
      progress: data,
    });
  } catch (err: unknown) {
    console.error("POST /api/career-roadmap error:", err);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

