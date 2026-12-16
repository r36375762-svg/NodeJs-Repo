  // module.exports = {
  //   apps: [
  //     {
  //       name: "express-app",
  //       script: "./dist/index.js", // TypeScript compiled output
  //       instances: "max",
  //       exec_mode: "cluster",
  //       watch: false,
  //       max_memory_restart: "500M",
  //       error_file: "./logs/err.log",
  //       out_file: "./logs/out.log",
  //       log_file: "./logs/combined.log",
  //       time: true,
  //       merge_logs: true,
  //       autorestart: true,
  //       max_restarts: 10,
  //       min_uptime: "10s",
  //     },
  //   ],
  // };

module.exports = {
  apps: [
    {
      // Application Name
      name: "express-app",

      // Compiled TypeScript output
      script: "./dist/index.js",

      // Cluster Configuration
      instances: "max",
      exec_mode: "cluster",

      // Environment Variables
      env: {
        NODE_ENV: "production",
        PORT: 8000,
      },

      // Restart Configuration
      watch: false,
      autorestart: true,
      max_restarts: 10,
      min_uptime: "10s",
      restart_delay: 3000,

      // Memory Management
      max_memory_restart: "500M",

      // Logging Configuration
      error_file: "./logs/err.log",
      out_file: "./logs/out.log",
      log_file: "./logs/combined.log",
      time: true,
      merge_logs: true,

      // Graceful Shutdown
      kill_timeout: 5000,
      listen_timeout: 10000,
    },
  ],
};

