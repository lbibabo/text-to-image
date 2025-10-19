export default {
  async fetch(request, env) {
    const inputs = {
      prompt: "A stunning young woman with long, flowing chestnut-brown hair illuminated by warm sunlight. Her eyes are captivating, deep hazel with a golden glow, framed by thick lashes. Her lips are full and painted a bold, seductive red, complementing her flawless, smooth skin with a subtle sun-kissed glow. Her expression is confident, alluring, and slightly mysterious.",
    };

    const response = await env.AI.run(
      "@cf/stabilityai/stable-diffusion-xl-base-1.0",
      inputs,
    );

    return new Response(response, {
      headers: {
        "content-type": "image/png",
      },
    });
  },
} satisfies ExportedHandler<Env>;
