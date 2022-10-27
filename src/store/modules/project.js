const project = {
  state: {
    hide: localStorage.getItem('SET_HIDE'),
    projectId: localStorage.getItem('SET_PROJECT_ID'),
    projectName: localStorage.getItem('SET_PROJECT_NAME')
  },
  mutations: {
    SET_HIDE: (state, hide) => {
      localStorage.setItem('SET_HIDE', hide)
      state.hide = hide
    },
    SET_PROJECT_ID: (state, projectId) => {
      localStorage.setItem('SET_PROJECT_ID', projectId)
      state.projectId = projectId
    },
    SET_PROJECT_NAME: (state, projectName) => {
      localStorage.setItem('SET_PROJECT_NAME', projectName)
      state.projectName = projectName
    },
    DEL_PROJECT_ID: (state, projectId) => {
      localStorage.removeItem('SET_PROJECT_ID')
      state.projectId = projectId
    },
    DEL_PROJECT_NAME: (state, projectName) => {
      localStorage.removeItem('SET_PROJECT_NAME')
      state.projectName = projectName
    }
  },
  actions: {
    SetHide({ commit }, hide) {
      commit('SET_HIDE', hide)
    },
    SetProjectId({ commit }, projectId) {
      commit('SET_PROJECT_ID', projectId)
    },
    SetProjectName({ commit }, projectName) {
      commit('SET_PROJECT_NAME', projectName)
    },
    DelProjectId({ commit }, projectId) {
      commit('DEL_PROJECT_ID', projectId)
    },
    DelProjectName({ commit }, projectName) {
      commit('DEL_PROJECT_NAME', projectName)
    }
  }
}
export default project
