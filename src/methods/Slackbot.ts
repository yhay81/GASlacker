import BaseAPI, { SlackParams } from './BaseAPI'

export default class Slackbot extends BaseAPI {
  public feedback = {
    list: (params: SlackParams = {}) => this._post('slackbot.feedback.list', params),
  }

  public skillSets = {
    create: (params: SlackParams = {}) => this._post('slackbot.skillSets.create', params),
    delete: (params: SlackParams = {}) => this._post('slackbot.skillSets.delete', params),
    delete_: (params: SlackParams = {}) => this.skillSets.delete(params),
    info: (params: SlackParams = {}) => this._post('slackbot.skillSets.info', params),
    items: {
      add: (params: SlackParams = {}) => this._post('slackbot.skillSets.items.add', params),
      remove: (params: SlackParams = {}) => this._post('slackbot.skillSets.items.remove', params),
    },
    library: {
      add: (params: SlackParams = {}) => this._post('slackbot.skillSets.library.add', params),
      remove: (params: SlackParams = {}) => this._post('slackbot.skillSets.library.remove', params),
    },
    list: (params: SlackParams = {}) => this._post('slackbot.skillSets.list', params),
    update: (params: SlackParams = {}) => this._post('slackbot.skillSets.update', params),
  }

  public skills = {
    create: (params: SlackParams = {}) => this._post('slackbot.skills.create', params),
    delete: (params: SlackParams = {}) => this._post('slackbot.skills.delete', params),
    delete_: (params: SlackParams = {}) => this.skills.delete(params),
    info: (params: SlackParams = {}) => this._post('slackbot.skills.info', params),
    library: {
      add: (params: SlackParams = {}) => this._post('slackbot.skills.library.add', params),
      remove: (params: SlackParams = {}) => this._post('slackbot.skills.library.remove', params),
    },
    list: (params: SlackParams = {}) => this._post('slackbot.skills.list', params),
    update: (params: SlackParams = {}) => this._post('slackbot.skills.update', params),
  }

  public traces = {
    list: (params: SlackParams = {}) => this._post('slackbot.traces.list', params),
  }
}
