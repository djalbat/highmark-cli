"use strict";

import { App as Server, StaticRouter } from "subservience";

import { ERROR } from "../constants";
import { UNABLE_TO_START_SERVER_MESSAGE } from "../messages";

export default function serverOperation(proceed, abort, context) {
  const { port, projectDirectoryName } = context,
        staticRouter = new StaticRouter(projectDirectoryName),
        server = new Server();

  server.use(staticRouter);

  server.on(ERROR, (error) => {
    let message;

    message = UNABLE_TO_START_SERVER_MESSAGE;

    console.log(message);

    ({ message } = error);

    console.log(message);

    abort();
  });

  server.listen(port, () => {
    console.log(`Server listening on port ${port}...`);

    Object.assign(context, {
      server
    });

    proceed();
  });
}
