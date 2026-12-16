"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return createIndexHTMLOperation;
    }
});
const _livelycli = require("lively-cli");
const _necessary = require("necessary");
const _highmarkmarkdown = require("highmark-markdown");
const _index = /*#__PURE__*/ _interop_require_default(require("../html/index"));
const _client = /*#__PURE__*/ _interop_require_default(require("../html/client"));
const _loading = /*#__PURE__*/ _interop_require_default(require("../css/loading"));
const _loading1 = /*#__PURE__*/ _interop_require_default(require("../html/loading"));
const _document = /*#__PURE__*/ _interop_require_default(require("../css/document"));
const _viewMode = /*#__PURE__*/ _interop_require_default(require("../html/viewMode"));
const _fileSystem = require("../utilities/fileSystem");
const _constants = require("../constants");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const { parseContent } = _necessary.templateUtilities, { concatenatePaths } = _necessary.pathUtilities;
function createIndexHTMLOperation(proceed, abort, context) {
    const { client, viewMode, highmarkCSS, highmarkHTML, projectDirectoryName } = context, fontCSS = `
        
          ${_highmarkmarkdown.stixTwoFontStyle}
          
          ${_highmarkmarkdown.inconsolataFontStyle}
          
        `, indexHTML = (0, _index.default)(client), clientHTML = (0, _client.default)(client), loadingHTML = (0, _loading1.default)(client), loadingCSS = (0, _loading.default)(client), documentCSS = (0, _document.default)(client), viewModeHTML = (0, _viewMode.default)(client, viewMode), liveReloadHTML = _livelycli.liveReloadSnippet, args = {
        fontCSS,
        clientHTML,
        loadingCSS,
        loadingHTML,
        documentCSS,
        highmarkCSS,
        highmarkHTML,
        viewModeHTML,
        liveReloadHTML
    };
    let content;
    content = indexHTML; ///
    const regularExpression = /{(.+?)}/g, parsedContent = parseContent(content, args, regularExpression);
    content = parsedContent; ///
    const filePath = concatenatePaths(projectDirectoryName, _constants.INDEX_HTML_FILE_NAME);
    (0, _fileSystem.writeFile)(filePath, content);
    proceed();
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9vcGVyYXRpb24vY3JlYXRlSW5kZXhIVE1MLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBsaXZlUmVsb2FkU25pcHBldCB9IGZyb20gXCJsaXZlbHktY2xpXCI7XG5pbXBvcnQgeyBwYXRoVXRpbGl0aWVzLCB0ZW1wbGF0ZVV0aWxpdGllcyB9IGZyb20gXCJuZWNlc3NhcnlcIjtcbmltcG9ydCB7IHN0aXhUd29Gb250U3R5bGUsIGluY29uc29sYXRhRm9udFN0eWxlIH0gZnJvbSBcImhpZ2htYXJrLW1hcmtkb3duXCI7XG5cbmltcG9ydCBjcmVhdGVJbmRleEhUTUwgZnJvbSBcIi4uL2h0bWwvaW5kZXhcIjtcbmltcG9ydCBjcmVhdGVDbGllbnRIVE1MIGZyb20gXCIuLi9odG1sL2NsaWVudFwiO1xuaW1wb3J0IGNyZWF0ZUxvYWRpbmdDU1MgZnJvbSBcIi4uL2Nzcy9sb2FkaW5nXCI7XG5pbXBvcnQgY3JlYXRlTG9hZGluZ0hUTUwgZnJvbSBcIi4uL2h0bWwvbG9hZGluZ1wiO1xuaW1wb3J0IGNyZWF0ZURvY3VtZW50Q1NTIGZyb20gXCIuLi9jc3MvZG9jdW1lbnRcIjtcbmltcG9ydCBjcmVhdGVWaWV3TW9kZUhUTUwgZnJvbSBcIi4uL2h0bWwvdmlld01vZGVcIjtcblxuaW1wb3J0IHsgd3JpdGVGaWxlIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9maWxlU3lzdGVtXCI7XG5pbXBvcnQgeyBJTkRFWF9IVE1MX0ZJTEVfTkFNRSB9IGZyb20gXCIuLi9jb25zdGFudHNcIjtcblxuY29uc3QgeyBwYXJzZUNvbnRlbnQgfSA9IHRlbXBsYXRlVXRpbGl0aWVzLFxuICAgICAgeyBjb25jYXRlbmF0ZVBhdGhzIH0gPSBwYXRoVXRpbGl0aWVzO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBjcmVhdGVJbmRleEhUTUxPcGVyYXRpb24ocHJvY2VlZCwgYWJvcnQsIGNvbnRleHQpIHtcbiAgY29uc3QgeyBjbGllbnQsIHZpZXdNb2RlLCBoaWdobWFya0NTUywgaGlnaG1hcmtIVE1MLCBwcm9qZWN0RGlyZWN0b3J5TmFtZSB9ID0gY29udGV4dCxcbiAgICAgICAgZm9udENTUyA9IGBcbiAgICAgICAgXG4gICAgICAgICAgJHtzdGl4VHdvRm9udFN0eWxlfVxuICAgICAgICAgIFxuICAgICAgICAgICR7aW5jb25zb2xhdGFGb250U3R5bGV9XG4gICAgICAgICAgXG4gICAgICAgIGAsXG4gICAgICAgIGluZGV4SFRNTCA9IGNyZWF0ZUluZGV4SFRNTChjbGllbnQpLFxuICAgICAgICBjbGllbnRIVE1MID0gY3JlYXRlQ2xpZW50SFRNTChjbGllbnQpLFxuICAgICAgICBsb2FkaW5nSFRNTCA9IGNyZWF0ZUxvYWRpbmdIVE1MKGNsaWVudCksXG4gICAgICAgIGxvYWRpbmdDU1MgPSBjcmVhdGVMb2FkaW5nQ1NTKGNsaWVudCksXG4gICAgICAgIGRvY3VtZW50Q1NTID0gY3JlYXRlRG9jdW1lbnRDU1MoY2xpZW50KSxcbiAgICAgICAgdmlld01vZGVIVE1MID0gY3JlYXRlVmlld01vZGVIVE1MKGNsaWVudCwgdmlld01vZGUpLFxuICAgICAgICBsaXZlUmVsb2FkSFRNTCA9IGxpdmVSZWxvYWRTbmlwcGV0LCAvLy9cbiAgICAgICAgYXJncyA9IHtcbiAgICAgICAgICBmb250Q1NTLFxuICAgICAgICAgIGNsaWVudEhUTUwsXG4gICAgICAgICAgbG9hZGluZ0NTUyxcbiAgICAgICAgICBsb2FkaW5nSFRNTCxcbiAgICAgICAgICBkb2N1bWVudENTUyxcbiAgICAgICAgICBoaWdobWFya0NTUyxcbiAgICAgICAgICBoaWdobWFya0hUTUwsXG4gICAgICAgICAgdmlld01vZGVIVE1MLFxuICAgICAgICAgIGxpdmVSZWxvYWRIVE1MXG4gICAgICAgIH07XG5cbiAgbGV0IGNvbnRlbnQ7XG5cbiAgY29udGVudCA9IGluZGV4SFRNTDsgIC8vL1xuXG4gIGNvbnN0IHJlZ3VsYXJFeHByZXNzaW9uID0gL3soLis/KX0vZyxcbiAgICAgICAgcGFyc2VkQ29udGVudCA9IHBhcnNlQ29udGVudChjb250ZW50LCBhcmdzLCByZWd1bGFyRXhwcmVzc2lvbik7XG5cbiAgY29udGVudCA9IHBhcnNlZENvbnRlbnQ7ICAvLy9cblxuICBjb25zdCBmaWxlUGF0aCA9IGNvbmNhdGVuYXRlUGF0aHMocHJvamVjdERpcmVjdG9yeU5hbWUsIElOREVYX0hUTUxfRklMRV9OQU1FKTtcblxuICB3cml0ZUZpbGUoZmlsZVBhdGgsIGNvbnRlbnQpO1xuXG4gIHByb2NlZWQoKTtcbn1cbiJdLCJuYW1lcyI6WyJjcmVhdGVJbmRleEhUTUxPcGVyYXRpb24iLCJwYXJzZUNvbnRlbnQiLCJ0ZW1wbGF0ZVV0aWxpdGllcyIsImNvbmNhdGVuYXRlUGF0aHMiLCJwYXRoVXRpbGl0aWVzIiwicHJvY2VlZCIsImFib3J0IiwiY29udGV4dCIsImNsaWVudCIsInZpZXdNb2RlIiwiaGlnaG1hcmtDU1MiLCJoaWdobWFya0hUTUwiLCJwcm9qZWN0RGlyZWN0b3J5TmFtZSIsImZvbnRDU1MiLCJzdGl4VHdvRm9udFN0eWxlIiwiaW5jb25zb2xhdGFGb250U3R5bGUiLCJpbmRleEhUTUwiLCJjcmVhdGVJbmRleEhUTUwiLCJjbGllbnRIVE1MIiwiY3JlYXRlQ2xpZW50SFRNTCIsImxvYWRpbmdIVE1MIiwiY3JlYXRlTG9hZGluZ0hUTUwiLCJsb2FkaW5nQ1NTIiwiY3JlYXRlTG9hZGluZ0NTUyIsImRvY3VtZW50Q1NTIiwiY3JlYXRlRG9jdW1lbnRDU1MiLCJ2aWV3TW9kZUhUTUwiLCJjcmVhdGVWaWV3TW9kZUhUTUwiLCJsaXZlUmVsb2FkSFRNTCIsImxpdmVSZWxvYWRTbmlwcGV0IiwiYXJncyIsImNvbnRlbnQiLCJyZWd1bGFyRXhwcmVzc2lvbiIsInBhcnNlZENvbnRlbnQiLCJmaWxlUGF0aCIsIklOREVYX0hUTUxfRklMRV9OQU1FIiwid3JpdGVGaWxlIl0sIm1hcHBpbmdzIjoiQUFBQTs7OzsrQkFtQkE7OztlQUF3QkE7OzsyQkFqQlU7MkJBQ2U7a0NBQ007OERBRTNCOytEQUNDO2dFQUNBO2lFQUNDO2lFQUNBO2lFQUNDOzRCQUVMOzJCQUNXOzs7Ozs7QUFFckMsTUFBTSxFQUFFQyxZQUFZLEVBQUUsR0FBR0MsNEJBQWlCLEVBQ3BDLEVBQUVDLGdCQUFnQixFQUFFLEdBQUdDLHdCQUFhO0FBRTNCLFNBQVNKLHlCQUF5QkssT0FBTyxFQUFFQyxLQUFLLEVBQUVDLE9BQU87SUFDdEUsTUFBTSxFQUFFQyxNQUFNLEVBQUVDLFFBQVEsRUFBRUMsV0FBVyxFQUFFQyxZQUFZLEVBQUVDLG9CQUFvQixFQUFFLEdBQUdMLFNBQ3hFTSxVQUFVLENBQUM7O1VBRVQsRUFBRUMsa0NBQWdCLENBQUM7O1VBRW5CLEVBQUVDLHNDQUFvQixDQUFDOztRQUV6QixDQUFDLEVBQ0RDLFlBQVlDLElBQUFBLGNBQWUsRUFBQ1QsU0FDNUJVLGFBQWFDLElBQUFBLGVBQWdCLEVBQUNYLFNBQzlCWSxjQUFjQyxJQUFBQSxpQkFBaUIsRUFBQ2IsU0FDaENjLGFBQWFDLElBQUFBLGdCQUFnQixFQUFDZixTQUM5QmdCLGNBQWNDLElBQUFBLGlCQUFpQixFQUFDakIsU0FDaENrQixlQUFlQyxJQUFBQSxpQkFBa0IsRUFBQ25CLFFBQVFDLFdBQzFDbUIsaUJBQWlCQyw0QkFBaUIsRUFDbENDLE9BQU87UUFDTGpCO1FBQ0FLO1FBQ0FJO1FBQ0FGO1FBQ0FJO1FBQ0FkO1FBQ0FDO1FBQ0FlO1FBQ0FFO0lBQ0Y7SUFFTixJQUFJRztJQUVKQSxVQUFVZixXQUFZLEdBQUc7SUFFekIsTUFBTWdCLG9CQUFvQixZQUNwQkMsZ0JBQWdCaEMsYUFBYThCLFNBQVNELE1BQU1FO0lBRWxERCxVQUFVRSxlQUFnQixHQUFHO0lBRTdCLE1BQU1DLFdBQVcvQixpQkFBaUJTLHNCQUFzQnVCLCtCQUFvQjtJQUU1RUMsSUFBQUEscUJBQVMsRUFBQ0YsVUFBVUg7SUFFcEIxQjtBQUNGIn0=