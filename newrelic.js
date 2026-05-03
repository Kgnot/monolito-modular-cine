'use strict'

const env = process.env.APP_ENV || 'local';
const isLocal = env === 'local';

exports.config = {
    app_name: [process.env.NEW_RELIC_APP_NAME || `backend-xd-${env}`],
    license_key: process.env.NEW_RELIC_LICENSE_KEY,
    logging: {
        level: isLocal ? 'debug' : 'info',
    },
    application_logging: {
        enabled: true,
        forwarding: {
            enabled: true,
        },
    },
    distributed_tracing: {
        enabled: true,
    },
};