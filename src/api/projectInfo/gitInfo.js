import request from '@/router/axios'

/*GIT提交记录list*/
export const getGitCommitList = (current, size, params) => {
  return request({
    url: '/api/blade-gitProjectCommitRecord/gitProjectCommitRecord/list',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
/*GIT库管理list*/
export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-gitProjectDic/gitProjectDic/list',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
export const getDetail = (id) => {
  return request({
    url: '/api/blade-gitProjectDic/gitProjectDic/detail',
    method: 'get',
    params: {
      id
    }
  })
}
export const add = (data) => {
  return request({
    url: '/api/blade-gitProjectDic/gitProjectDic/submit',
    method: 'post',
    data: data
  })
}
export const update = (data) => {
  return request({
    url: '/api/blade-gitProjectDic/gitProjectDic/submit',
    method: 'post',
    data: data
  })
}
export const del = (ids) => {
  return request({
    url: '/api/blade-gitProjectDic/gitProjectDic/remove',
    method: 'post',
    params: {
      ids
    }
  })
}
export const sonarResult = (data) => {
  return request({
    url: '/api/sonar/scanWholeRecord/create',
    method: 'post',
    data: data
  })
}
