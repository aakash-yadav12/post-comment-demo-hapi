const Hapi = require('@hapi/hapi');
const config = require('config');
const Boom = require('@hapi/boom');
const jwt = require('jsonwebtoken');
const { connect } = require('./database/db');
const fs = require('fs');
const path = require('path');

const host = config.has('SERVER.HOST') ? config.get('SERVER.HOST') : 'localhost'
const port = config.has('SERVER.PORT') ? config.get('SERVER.PORT') : 3000
const SECRET_KEY = config.get('SERVER.SECRET_KEY');

// DB connect
connect();

const init = async () => {
    try {
        const server = Hapi.server({
            port: port,
            host: host
        })

        server.auth.scheme('basic', () => {
            return {
                authenticate: async (req, h) => {
                    try {
                        const token = req.headers.token;

                        if (!token) {
                            throw Boom.unauthorized("Token not found");
                        }

                        const decoded = jwt.verify(token, SECRET_KEY);

                        if (!decoded) {
                            throw Boom.unauthorized("Invalid token");
                        }

                        return h.authenticated({ credentials: { user: decoded } });
                    } catch (error) {
                        console.log("Error in authentication :-", error.message);
                        throw Boom.unauthorized("Invalid or expired token");
                    }
                }
            };
        });


        server.auth.strategy('default', 'basic')

        const routeDir = path.join(__dirname, 'routes');
        const files = fs.readdirSync(routeDir);

        files.forEach((file) => {
            const route = require(path.join(routeDir, file));

            if (Array.isArray(route)) {
                route.forEach(r => server.route(r));
            } else {
                server.route(route);
            }
        });

        await server.start();
        console.log('Server running on %s', server.info.uri);
    } catch (error) {
        console.log('Error in running server:- ', error);
    }
}

init();