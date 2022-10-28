<template>
  <div class="tag-margin">
    <div>
      <label class="tag-label">{{ label }}</label>
    </div>
    <div class="bottom">
    </div>
  </div>
</template>

<script>

export default {
  name: 'PanelTag',
  components: {},
  props: {
    label: {
      type: String,
      default: '分组名称',
      require: true
    },
    split: {
      type: Boolean,
      default: true
    }
  },
  computed: {},
  watch: {},
  beforeMount() {},
  mounted() {},
  methods: {}
}
</script>
<style scoped>
  .tag-split {
    background-color:#3DACFE;
    color:#3DACFE
  }
  .bottom {
    width: 75px;
    height: 1px;
    padding-top: 3px;
    background-color:#3DACFE;
  }
  .tag-margin {
    position: relative;
    margin-bottom: 0.2rem;
    margin-top: 0.2rem;
  }
  .tag-label {
    color: #303133;
    font-size: 1.2rem;
    font-weight: bold;
  }
</style>
