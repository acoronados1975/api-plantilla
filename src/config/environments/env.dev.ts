export default {
    API: {
      ENVIRONMENT: process.env.NODE_ENV || "DEV",
      NAME:
        process.env.API_NAME ||
        "SISTEMA",
      VERSION: process.env.API_VERSION || "v1.0.0",
      HOST: process.env.DEV_API_HOST || "",
      PORT: process.env.DEV_API_PORT || 3005,
    },
    OTROS: {
      JWT_SECRET: process.env.DEV_JWT_SECRET ?? undefined,
      FILE_DESTINATION: process.env.DEV_UPLOADED_FILES_DESTINATION ?? undefined,
    },
    POSTGRES: {
      HOST: process.env.DEV_POSTGRES_HOST ?? undefined,
      PORT: process.env.DEV_POSTGRES_PORT ?? undefined,
      USER: process.env.DEV_POSTGRES_USER ?? undefined,
      PASSWORD: process.env.DEV_POSTGRES_PASSWORD ?? undefined,
      DB_NAME: process.env.DEV_POSTGRES_NAME ?? undefined,
    },


  };
  