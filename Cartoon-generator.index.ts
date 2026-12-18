import { serve } from "https://deno.land/x/sift@0.6.0/mod.ts"

serve({
  "/": async (req) => {
    return new Response(
      JSON.stringify({ message: "Cartoon Generator Function is ready" }),
      {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      },
    );
  },
});
