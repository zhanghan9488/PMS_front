const project = {
  state: {
    projectId: localStorage.getItem('SET_PROJECT_ID'),
    projectName: localStorage.getItem('SET_PROJECT_NAME')
  },
  mutations: {
    SET_PROJECT_ID: (state, projectId) => {
      localStorage.setItem('SET_PROJECT_ID', projectId)
      state.projectId = projectId
    },
    SET_PROJECT_NAME: (state, projectName) => {
      localStorage.setItem('SET_PROJECT_NAME', projectName)
      state.projectName = projectName
    }
  },
  actions: {
    SetProjectId({ commit }, projectId) {
      commit('SET_PROJECT_ID', projectId)
    },
    SetProjectName({ commit }, projectName) {
      commit('SET_PROJECT_NAME', projectName)
    }
  }
}
export default project
