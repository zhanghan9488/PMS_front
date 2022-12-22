import request from '@/router/axios';

export const getProjectFileList = (current, size, params) => {
  return request({
    url: '/api/blade-projectFile/projectFile/queryProjectFiles',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}
export const getOtherFileList = (current, size, params) => {
  return request({
    url: '/api/otherFile/otherFile/page',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}
export const otherFileAdd = (data) => {
  return request({
    url: '/api/otherFile/otherFile/submit',
    method: 'post',
    data:data
  })
}
export const otherFileDel = (ids) => {
  return request({
    url: '/api/otherFile/otherFile/remove',
    method: 'post',
    params:{
      ids
    }
  })
}
export const otherFileUpload = (data, onUploadProgress) => {
  return request({
    url: '/api/blade-resource/oss/endpoint/put-file-attach',
    method: 'post',
    timeout: 60 * 60 * 10000,
    data:data,
    onUploadProgress
  })
}
