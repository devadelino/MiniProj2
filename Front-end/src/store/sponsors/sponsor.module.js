import sponsorService from '@/api/sponsor.service';
import {
  FETCH_SPONSORS,
  FETCH_SPONSOR,
  ADD_SPONSOR,
  EDIT_SPONSOR,
  REMOVE_SPONSOR,
  SET_SPONSORS,
  SET_CURRENT_SPONSOR,
  SET_MESSAGE
} from './sponsor.constants';

const state = {
  sponsors: [],
  currentSponsor: null,
  message: ''
};

const getters = {
  getSponsors: state => state.sponsors,
  getCurrentSponsor: state => state.currentSponsor,
  getMessage: state => state.message
};

const actions = {
  [FETCH_SPONSORS]: async ({ commit, rootState }) => {
    try {
      const response = await sponsorService.getSponsors(rootState.auth.token);
      commit(SET_SPONSORS, response.body || []);
      return response;
    } catch (error) {
      commit(SET_MESSAGE, error.message);
      throw error;
    }
  },

  [FETCH_SPONSOR]: async ({ commit, rootState }, id) => {
    try {
      const response = await sponsorService.getSponsor(rootState.auth.token, id);
      commit(SET_CURRENT_SPONSOR, response.body || null);
      return response;
    } catch (error) {
      commit(SET_MESSAGE, error.message);
      throw error;
    }
  },

  [ADD_SPONSOR]: async ({ commit, rootState }, payload) => {
    try {
      const response = await sponsorService.addSponsor(rootState.auth.token, payload);
      commit(SET_MESSAGE, `O patrocinador ${response.body.name} foi adicionado com sucesso!`);
      return response;
    } catch (error) {
      commit(SET_MESSAGE, error.message);
      throw error;
    }
  },

  [EDIT_SPONSOR]: async ({ commit, rootState }, payload) => {
    try {
      const response = await sponsorService.editSponsor(rootState.auth.token, payload);
      commit(SET_MESSAGE, `O patrocinador ${response.body.name} foi atualizado com sucesso!`);
      return response;
    } catch (error) {
      commit(SET_MESSAGE, error.message);
      throw error;
    }
  },

  [REMOVE_SPONSOR]: async ({ commit, rootState }, id) => {
    try {
      const response = await sponsorService.removeSponsor(rootState.auth.token, id);
      commit(SET_MESSAGE, 'O patrocinador foi removido com sucesso!');
      return response;
    } catch (error) {
      commit(SET_MESSAGE, error.message);
      throw error;
    }
  }
};

const mutations = {
  [SET_SPONSORS]: (state, sponsors) => {
    state.sponsors = sponsors;
  },
  [SET_CURRENT_SPONSOR]: (state, sponsor) => {
    state.currentSponsor = sponsor;
  },
  [SET_MESSAGE]: (state, message) => {
    state.message = message;
  }
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations
};
