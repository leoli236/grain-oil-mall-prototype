<script>
export default {
  onLaunch() {
    // 应用启动：数据层在此初始化（store/index.js -> initStores）
  },
  onShow() {},
  onHide() {}
}
</script>

<style>
/* 引入设计令牌与全局样式 */
@import './styles/tokens.css';
@import './styles/common.css';

page {
  background-color: var(--color-bg);
  font-family: var(--font-family-base);
  color: var(--color-text);
  font-size: var(--font-size-body);
}
</style>
