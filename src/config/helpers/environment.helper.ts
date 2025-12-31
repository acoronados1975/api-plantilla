export default () => {
    return {
      getEnvironment: async () => {
        let env: any = {};
        switch (process.env.NODE_ENV) {
          case "DEV":
            env = await import("./../environments/env.dev");
            break;
        }
  
        return env.default;
      },
    };
  };
  