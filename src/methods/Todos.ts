import BaseAPI, { SlackParams } from './BaseAPI'

export default class Todos extends BaseAPI {
  public create(params: SlackParams = {}) {
    return this._post('todos.create', params)
  }

  public list(params: SlackParams = {}) {
    return this._post('todos.list', params)
  }

  public update(params: SlackParams = {}) {
    return this._post('todos.update', params)
  }
}
