module.exports = {
  //路径前缀
  publicPath: "/",
  // 在npm run build 或 yarn build 时 ，生成文件的目录名称（要和baseUrl的生产环境路径一致）（默认dist）
  outputDir: 'pms',
  // 用于放置生成的静态资源 (js、css、img、fonts) 的；（项目打包之后，静态资源会放在这个文件夹下）
  assetsDir: 'static',
  lintOnSave: true,
  productionSourceMap: false,
  chainWebpack: (config) => {
    //忽略的打包文件
    config.externals({
      'vue': 'Vue',
      'vue-router': 'VueRouter',
      'vuex': 'Vuex',
      'axios': 'axios',
      'element-ui': 'ELEMENT',
    });
    const entry = config.entry('app');
    entry.add('babel-polyfill').end();
    entry.add('classlist-polyfill').end();
    entry.add('@/mock').end();
  },
  css: {
    extract: { ignoreOrder: true }
  },
  //开发模式反向代理配置，生产模式请使用Nginx部署并配置反向代理
  devServer: {
    port: 1889,
    proxy: {
      '/api': {
        //本地服务接口地址
        // target: 'http://localhost:19081',
        // target: 'http://192.168.10.118:19081',
        // target: 'http://192.168.10.105:19081',
        // target: 'http://sv9pak.natappfree.cc',
        // target: 'http://192.168.3.113:19081',
        //  target: 'http://192.168.3.131:8081',
        target: 'http://mulc.cn:19081',
        // target: 'http://kzaszr.natappfree.cc',
        //测试服务器接口地址
        // target: 'http://6tbd9y.natappfree.cc ',

        // target: 'http://36.137.246.156:19081',
        // target:"http://66rfnb.natappfree.cc",

        ws: true,
        pathRewrite: {
          '^/api': '/'
        }
      }
    }
  }
};
