const project = {
  state: {
    projectId: localStorage.getItem('SET_PROJECT_ID')
  },
  mutations: {
    SET_PROJECT_ID: (state, projectId) => {
      localStorage.setItem('SET_PROJECT_ID', projectId)
      state.projectId = projectId
    }
  },
  actions: {
    SetProjectId({ commit }, projectId) {
      commit('SET_PROJECT_ID', projectId)
    }
  }
}
export default project
