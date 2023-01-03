const project = {
  state: {
    hide: localStorage.getItem('SET_HIDE'),
    projectId: localStorage.getItem('SET_PROJECT_ID'),
    pageId: localStorage.getItem('SET_PAGE_ID'),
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
    SET_PAGE_ID: (state, pageId) => {
      localStorage.setItem('SET_PROJECT_ID', pageId)
      state.pageId = pageId
    },
    SET_PROJECT_NAME: (state, projectName) => {
      localStorage.setItem('SET_PROJECT_NAME', projectName)
      state.projectName = projectName
    },
    DEL_PROJECT_ID: (state, projectId) => {
      localStorage.removeItem('SET_PROJECT_ID')
      state.projectId = projectId
    },
    DEL_PAGE_ID: (state, pageId) => {
      localStorage.removeItem('SET_PAGE_ID')
      state.pageId = pageId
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
    SetPageId({ commit }, pageId) {
      commit('SET_PAGE_ID', pageId)
    },
    SetProjectName({ commit }, projectName) {
      commit('SET_PROJECT_NAME', projectName)
    },
    DelProjectId({ commit }, projectId) {
      commit('DEL_PROJECT_ID', projectId)
    },
    DelPageId({ commit }, pageId) {
      commit('DEL_PAGE_ID', pageId)
    },
    DelProjectName({ commit }, projectName) {
      commit('DEL_PROJECT_NAME', projectName)
    }
  }
}
export default project
