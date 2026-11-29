<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title">Developments</h1>
        <p class="page-subtitle">個人で開発したWEBサービス・アプリケーション</p>
      </div>
    </section>

    <!-- Web Services Section -->
    <section id="web-services" class="works-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Webサービス</h2>
          <p class="section-subtitle">Web Services</p>
        </div>
        <div class="works-grid">
          <a v-for="development in developments" :key="development.title" :href="development.url" target="_blank" class="work-card">
            <div class="work-image">
              <img :src="`/images/service/${development.image}`" :alt="development.title" width="1200" height="800" loading="lazy" decoding="async" @error="handleImgError">
              <div class="work-image-placeholder">{{ development.title }}</div>
            </div>
            <div class="work-content">
              <h3 class="work-title">{{ development.title }}</h3>
              <p class="work-desc">{{ development.description }}</p>
              <div class="work-techs">
                <span v-for="tech in development.techs" :key="tech" class="tech-tag">{{ tech }}</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- npm Packages Section -->
    <section id="npm-packages" class="npm-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">NPMパッケージ</h2>
          <p class="section-subtitle">Npm Packages</p>
        </div>
        <div class="npm-grid">
          <a v-for="pkg in npmPackages" :key="pkg.name" :href="pkg.url" target="_blank" class="npm-card">
            <div class="npm-header">
              <div class="npm-icon">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/npm/npm-original-wordmark.svg" alt="npm">
              </div>
              <div class="npm-info">
                <h3 class="npm-name">{{ pkg.name }}</h3>
                <span class="npm-version">v{{ pkg.version }}</span>
              </div>
            </div>
            <p class="npm-desc">{{ pkg.description }}</p>
            <div class="npm-footer">
              <div class="npm-techs">
                <span v-for="tech in pkg.techs" :key="tech" class="tech-tag">{{ tech }}</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Composer Packages Section -->
    <section id="composer-packages" class="npm-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Composerパッケージ</h2>
          <p class="section-subtitle">Composer Packages</p>
        </div>
        <div class="npm-grid">
          <a v-for="pkg in composerPackages" :key="pkg.name" :href="pkg.url" target="_blank" class="npm-card composer-card">
            <div class="npm-header">
              <div class="npm-icon">
                <img src="https://cdn.simpleicons.org/packagist/F28D1A" alt="Packagist">
              </div>
              <div class="npm-info">
                <h3 class="npm-name">{{ pkg.name }}</h3>
                <span class="npm-version">v{{ pkg.version }}</span>
              </div>
            </div>
            <p class="npm-desc">{{ pkg.description }}</p>
            <div class="npm-footer">
              <div class="npm-techs">
                <span v-for="tech in pkg.techs" :key="tech" class="tech-tag">{{ tech }}</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Chrome Extensions Section -->
    <section id="chrome-extensions" class="works-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Chrome拡張機能</h2>
          <p class="section-subtitle">Chrome Extensions</p>
        </div>
        <div class="works-grid">
          <a v-for="chromeExtension in chromeExtensions" :key="chromeExtension.title" :href="chromeExtension.url" target="_blank" class="work-card">
            <div class="work-image">
              <img :src="`/images/service/${chromeExtension.image}`" :alt="chromeExtension.title" width="1200" height="800" loading="lazy" decoding="async" @error="handleImgError">
              <div class="work-image-placeholder">{{ chromeExtension.title }}</div>
            </div>
            <div class="work-content">
              <h3 class="work-title">{{ chromeExtension.title }}</h3>
              <p class="work-desc">{{ chromeExtension.description }}</p>
              <div class="work-techs">
                <span v-for="tech in chromeExtension.techs" :key="tech" class="tech-tag">{{ tech }}</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- VSCode Extensions Section -->
    <section id="vscode-extensions" class="npm-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">VSCode拡張機能</h2>
          <p class="section-subtitle">VSCode Extensions</p>
        </div>
        <div class="npm-grid">
          <a v-for="vscodeExtension in vscodeExtensions" :key="vscodeExtension.title" :href="vscodeExtension.url" target="_blank" class="npm-card vscode-card">
            <div class="npm-header">
              <div class="npm-icon">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" alt="VSCode">
              </div>
              <div class="npm-info">
                <h3 class="npm-name">{{ vscodeExtension.title }}</h3>
              </div>
            </div>
            <p class="npm-desc">{{ vscodeExtension.description }}</p>
            <div class="npm-footer">
              <div class="npm-techs">
                <span v-for="tech in vscodeExtension.techs" :key="tech" class="tech-tag">{{ tech }}</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- LINE Stamps Section -->
    <section id="line-stamps" class="line-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">LINEスタンプ</h2>
          <p class="section-subtitle">LINE Stamps</p>
        </div>
        <div class="line-grid">
          <a v-for="stamp in lineStamps" :key="stamp.title" :href="stamp.url" target="_blank" class="line-card">
            <div class="line-image">
              <img :src="`/images/service/${stamp.image}`" :alt="stamp.title" width="710" height="352" loading="lazy" decoding="async" @error="handleImgError">
              <div class="line-image-placeholder">{{ stamp.title }}</div>
            </div>
            <div class="line-content">
              <h3 class="line-title">{{ stamp.title }}</h3>
              <p class="line-desc">{{ stamp.description }}</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { usePageSeo } from '~/composables/usePageSeo'
import { usePortfolio } from '~/composables/usePortfolio'

usePageSeo({
  title: 'Developments',
  description: 'ishi720が個人開発したWebサービス、Chrome拡張機能、VS Code拡張機能、npmパッケージ、Composerパッケージ、LINEスタンプの一覧です。',
  path: '/developments/',
})

const { developments, chromeExtensions, vscodeExtensions, lineStamps, npmPackages, composerPackages } = usePortfolio()

const handleImgError = (e: Event) => {
  (e.target as HTMLImageElement).style.display = 'none'
}
</script>

<style lang="scss" scoped>
@use 'sass:color';
@use '~/assets/scss/variables' as *;
@use '~/assets/scss/mixins' as *;

// LINE Stamps Section
.line-section {
  padding: 60px 0 40px;
  background: linear-gradient(180deg, $bg 0%, color.adjust($bg, $lightness: -2%) 100%);
}

.line-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 24px;
}

.line-card {
  background: $card-bg;
  border-radius: $radius;
  overflow: hidden;
  box-shadow: $shadow;
  transition: $transition;
  border-left: 4px solid $color-line;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-hover;

    .line-image img {
      transform: scale(1.02);
    }
  }
}

.line-image {
  position: relative;
  background: $bg;
  overflow: hidden;

  img {
    width: 100%;
    height: auto;
    object-fit: cover;
    transition: $transition;

    &:not([style*="display: none"]) + .line-image-placeholder {
      display: none;
    }
  }

  &-placeholder {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.9rem;
    color: $text-light;
    padding: 20px;
    text-align: center;
    background: linear-gradient(135deg, #e8e8e8 0%, #f5f5f5 100%);
  }
}

.line-content {
  padding: 20px;
}

.line-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 8px;
  color: $text;
}

.line-desc {
  font-size: 0.85rem;
  color: $text-light;
  line-height: 1.6;
}

@include mobile {
  .line-grid {
    @include mobile-grid-single;
  }
}
</style>