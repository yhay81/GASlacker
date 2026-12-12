import BaseAPI, { SlackParams } from './BaseAPI';
export default class Todos extends BaseAPI {
    create(params?: SlackParams): import("./BaseAPI").SlackResponse;
    list(params?: SlackParams): import("./BaseAPI").SlackResponse;
    update(params?: SlackParams): import("./BaseAPI").SlackResponse;
}
