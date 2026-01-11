// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: "Node JS + React",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/withastro/starlight",
        },
      ],
      sidebar: [
        {
          label: "NodeJS",
          autogenerate: { directory: "Chapter1" },
        },
        {
          label: "React",
          autogenerate: { directory: "Chapter2" },
        },
      ],
    }),
  ],
});
