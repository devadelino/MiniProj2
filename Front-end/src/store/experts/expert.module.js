import expertService from '@/api/expert.service';
import {
  FETCH_EXPERTS,
  FETCH_EXPERT,
  ADD_EXPERT,
  EDIT_EXPERT,
  REMOVE_EXPERT,
  SET_EXPERTS,
  SET_CURRENT_EXPERT,
  SET_MESSAGE
} from './expert.constants';

const state = {
  experts: [],
  currentExpert: null,
  message: ''
};

const getters = {
  getExperts: state => state.experts,
  getCurrentExpert: state => state.currentExpert,
  getMessage: state => state.message
};

const actions = {
  [FETCH_EXPERTS]: async ({ commit, rootState }) => {
    try {
      const response = await expertService.getExperts(rootState.auth.token);
      commit(SET_EXPERTS, response.body || []);
      return response;
    } catch (error) {
      commit(SET_MESSAGE, error.message);
      throw error;
    }
  },

  [FETCH_EXPERT]: async ({ commit, rootState }, id) => {
    try {
      const response = await expertService.getExpert(rootState.auth.token, id);
      commit(SET_CURRENT_EXPERT, response.body || null);
      return response;
    } catch (error) {
      commit(SET_MESSAGE, error.message);
      throw error;
    }
  },

  [ADD_EXPERT]: async ({ commit, rootState }, payload) => {
    try {
      const response = await expertService.addExpert(rootState.auth.token, payload);
      commit(SET_MESSAGE, `O especialista ${response.body.name} foi adicionado com sucesso!`);
      return response;
    } catch (error) {
      commit(SET_MESSAGE, error.message);
      throw error;
    }
  },

  [EDIT_EXPERT]: async ({ commit, rootState }, payload) => {
    try {
      const response = await expertService.editExpert(rootState.auth.token, payload);
      commit(SET_MESSAGE, `O especialista ${response.body.name} foi atualizado com sucesso!`);
      return response;
    } catch (error) {
      commit(SET_MESSAGE, error.message);
      throw error;
    }
  },

  [REMOVE_EXPERT]: async ({ commit, rootState }, id) => {
    try {
      const response = await expertService.removeExpert(rootState.auth.token, id);
      commit(SET_MESSAGE, 'O especialista foi removido com sucesso!');
      return response;
    } catch (error) {
      commit(SET_MESSAGE, error.message);
      throw error;
    }
  }
};

const mutations = {
  [SET_EXPERTS]: (state, experts) => {
    state.experts = experts;
  },
  [SET_CURRENT_EXPERT]: (state, expert) => {
    state.currentExpert = expert;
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