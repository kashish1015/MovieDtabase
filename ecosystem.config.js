module.exports = {
  apps: [
    {
      name: "crm-api",
      script: "app.js",
      instances: 1,              // change to "max" if you want cluster mode
      exec_mode: "fork",         // fork for single instance
      watch: false,
      autorestart: true,
      max_memory_restart: "500M",
      env: {
        NODE_ENV: "development",
        PORT: 3000
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 3000
      }
    }
  ]
};