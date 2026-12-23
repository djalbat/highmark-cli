"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return serverOperation;
    }
});
const _subservience = require("subservience");
const _constants = require("../constants");
const _messages = require("../messages");
function serverOperation(proceed, abort, context) {
    const { port, projectDirectoryName } = context, staticRouter = new _subservience.StaticRouter(projectDirectoryName), server = new _subservience.App();
    server.use(staticRouter);
    server.on(_constants.ERROR, (error)=>{
        let message;
        message = _messages.UNABLE_TO_START_SERVER_MESSAGE;
        console.log(message);
        ({ message } = error);
        console.log(message);
        abort();
    });
    server.listen(port, ()=>{
        console.log(`Server listening on port ${port}...`);
        Object.assign(context, {
            server
        });
        proceed();
    });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9vcGVyYXRpb24vc2VydmVyLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBBcHAgYXMgU2VydmVyLCBTdGF0aWNSb3V0ZXIgfSBmcm9tIFwic3Vic2VydmllbmNlXCI7XG5cbmltcG9ydCB7IEVSUk9SIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuaW1wb3J0IHsgVU5BQkxFX1RPX1NUQVJUX1NFUlZFUl9NRVNTQUdFIH0gZnJvbSBcIi4uL21lc3NhZ2VzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHNlcnZlck9wZXJhdGlvbihwcm9jZWVkLCBhYm9ydCwgY29udGV4dCkge1xuICBjb25zdCB7IHBvcnQsIHByb2plY3REaXJlY3RvcnlOYW1lIH0gPSBjb250ZXh0LFxuICAgICAgICBzdGF0aWNSb3V0ZXIgPSBuZXcgU3RhdGljUm91dGVyKHByb2plY3REaXJlY3RvcnlOYW1lKSxcbiAgICAgICAgc2VydmVyID0gbmV3IFNlcnZlcigpO1xuXG4gIHNlcnZlci51c2Uoc3RhdGljUm91dGVyKTtcblxuICBzZXJ2ZXIub24oRVJST1IsIChlcnJvcikgPT4ge1xuICAgIGxldCBtZXNzYWdlO1xuXG4gICAgbWVzc2FnZSA9IFVOQUJMRV9UT19TVEFSVF9TRVJWRVJfTUVTU0FHRTtcblxuICAgIGNvbnNvbGUubG9nKG1lc3NhZ2UpO1xuXG4gICAgKHsgbWVzc2FnZSB9ID0gZXJyb3IpO1xuXG4gICAgY29uc29sZS5sb2cobWVzc2FnZSk7XG5cbiAgICBhYm9ydCgpO1xuICB9KTtcblxuICBzZXJ2ZXIubGlzdGVuKHBvcnQsICgpID0+IHtcbiAgICBjb25zb2xlLmxvZyhgU2VydmVyIGxpc3RlbmluZyBvbiBwb3J0ICR7cG9ydH0uLi5gKTtcblxuICAgIE9iamVjdC5hc3NpZ24oY29udGV4dCwge1xuICAgICAgc2VydmVyXG4gICAgfSk7XG5cbiAgICBwcm9jZWVkKCk7XG4gIH0pO1xufVxuIl0sIm5hbWVzIjpbInNlcnZlck9wZXJhdGlvbiIsInByb2NlZWQiLCJhYm9ydCIsImNvbnRleHQiLCJwb3J0IiwicHJvamVjdERpcmVjdG9yeU5hbWUiLCJzdGF0aWNSb3V0ZXIiLCJTdGF0aWNSb3V0ZXIiLCJzZXJ2ZXIiLCJTZXJ2ZXIiLCJ1c2UiLCJvbiIsIkVSUk9SIiwiZXJyb3IiLCJtZXNzYWdlIiwiVU5BQkxFX1RPX1NUQVJUX1NFUlZFUl9NRVNTQUdFIiwiY29uc29sZSIsImxvZyIsImxpc3RlbiIsIk9iamVjdCIsImFzc2lnbiJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7K0JBT0E7OztlQUF3QkE7Ozs4QkFMb0I7MkJBRXRCOzBCQUN5QjtBQUVoQyxTQUFTQSxnQkFBZ0JDLE9BQU8sRUFBRUMsS0FBSyxFQUFFQyxPQUFPO0lBQzdELE1BQU0sRUFBRUMsSUFBSSxFQUFFQyxvQkFBb0IsRUFBRSxHQUFHRixTQUNqQ0csZUFBZSxJQUFJQywwQkFBWSxDQUFDRix1QkFDaENHLFNBQVMsSUFBSUMsaUJBQU07SUFFekJELE9BQU9FLEdBQUcsQ0FBQ0o7SUFFWEUsT0FBT0csRUFBRSxDQUFDQyxnQkFBSyxFQUFFLENBQUNDO1FBQ2hCLElBQUlDO1FBRUpBLFVBQVVDLHdDQUE4QjtRQUV4Q0MsUUFBUUMsR0FBRyxDQUFDSDtRQUVYLENBQUEsRUFBRUEsT0FBTyxFQUFFLEdBQUdELEtBQUk7UUFFbkJHLFFBQVFDLEdBQUcsQ0FBQ0g7UUFFWlo7SUFDRjtJQUVBTSxPQUFPVSxNQUFNLENBQUNkLE1BQU07UUFDbEJZLFFBQVFDLEdBQUcsQ0FBQyxDQUFDLHlCQUF5QixFQUFFYixLQUFLLEdBQUcsQ0FBQztRQUVqRGUsT0FBT0MsTUFBTSxDQUFDakIsU0FBUztZQUNyQks7UUFDRjtRQUVBUDtJQUNGO0FBQ0YifQ==