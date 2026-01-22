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
          collapsed: true,
          items: [
            {
              label: "Chapter I",
              collapsed: true,
              items: [
                "learnnodejs/01-SetupProjectDanArsitekturDasar",
                "learnnodejs/02-RESTAPIFundamentals",
                "learnnodejs/03-LayeredArchitectureDAODanService",
                "learnnodejs/04-RoutesDanCRUDEndpoints",
                "learnnodejs/05-ES6FeaturesBestPractices",
              ].map((value) => value.toLowerCase()),
            },
            {
              label: "Chapter II",
              collapsed: true,
              items: [
                "learnnodejs/06-SchemaValidationDanMiddleware",
                "learnnodejs/07-ControllerPatternDanSecurityHelmet",
                "learnnodejs/08-RingkasanNextSteps",
                "learnnodejs/09-RateLimitingCompressionProduction",
                "learnnodejs/10-LoggingEnvironmentVariablesFinalWrap",
              ].map((value) => value.toLowerCase()),
            },
            {
              label: "Chapter III",
              collapsed: true,
              items: [
                "learnnodejs/11-PrismaORM",
                "learnnodejs/12-AuthenticationDanAuthorization",
                "learnnodejs/13-UnitDanIntegrationTesting",
                "learnnodejs/14-Containerization",
                "learnnodejs/15-APIDocumentation",
              ].map((value) => value.toLowerCase()),
            },
          ],
        },
        {
          label: "React",
          collapsed: true,
          autogenerate: { directory: "Chapter2" },
        },
      ],
    }),
  ],
});
