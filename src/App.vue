<script>
import { defineComponent } from "vue";
import FooterComponent from "@/components/FooterComponent.vue";
import HeaderComponent from "@/components/HeaderComponent.vue";

export default defineComponent({
  components: {
		FooterComponent,
		HeaderComponent
	}
})
</script>

<template>
  <div class="wrapper">
    <HeaderComponent class="header--component"/>
    <main>
      <RouterView />
    </main>
    <FooterComponent class="footer--component"/>
  </div>
</template>

<style lang="stylus">
@import "/styles/normalize.styl"
@import "/styles/button.styl"
@import "/styles/fonts.styl"
@import "/styles/variables.styl"
@import "/styles/global.styl"
</style>
