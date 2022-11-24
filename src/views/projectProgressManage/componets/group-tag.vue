<template>
  <div class="tag-margin">
    <span v-if="split" class="tag-split">|</span>
    <label class="tag-label">  {{ label }}</label>
  </div>
</template>

<script>

export default {
  name: 'GroupTag',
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
  .tag-margin {
    margin-bottom: 0.2rem;
    margin-top: 0.2rem;
  }
  .tag-label {
    color: #303133;
    font-size: 0.9rem;
  }
</style>
