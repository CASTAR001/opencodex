import { Plugin, Store, SettingsPage, Style } from '@opencode/plugin/gui'
import { Schema } from 'effect'
import { createEffect, createSignal, onCleanup } from 'solid-js'
import { defaults, fields, fontCSS, localFaces } from './fonts.js'
import { settingsPage } from './settings.js'
import styles from './settings.css'

const en = {
  title:'Bilingual fonts', intro:'Choose local fonts for Chinese and Latin text. Each field can follow OpenCode independently.',
  text:'Interface and messages', code:'Code', zh:'Chinese', latin:'Latin letters', en:'Latin letters and numbers', followLatin:'Use the prose Latin font', systemFallback:'System fallback', digits:'Digits (lining and tabular)', fallback:'Chinese fallback', math:'Formulas', mathFace:'Math font',
  native:'Follow OpenCode', custom:'Other installed font…', name:'Font name', example:'Family or PostScript name',
  missing:'Font unavailable on this device. Using the next available font.', reset:'Restore defaults',
  preview:'Preview', textPreview:'Review the update · 检查更新，预算 1180 / 9927。',
}
const zh = {
  title:'中英文字体', intro:'为中文和西文分别选择本机字体。每一项都可以单独跟随 OpenCode。',
  text:'界面与消息正文', code:'代码', zh:'中文', latin:'西文', en:'西文与数字', followLatin:'随正文西文', systemFallback:'系统后备', digits:'正文数字（齐线等宽）', fallback:'中文后备', math:'公式', mathFace:'数学字体',
  native:'跟随 OpenCode', custom:'其他本机字体…', name:'字体名称', example:'字体家族名或 PostScript 名',
  missing:'本机未找到该字体，将使用后续字体。', reset:'恢复默认',
  preview:'预览', textPreview:'Review the update · 检查更新，预算 1180 / 9927。',
}

export default Plugin.define({
  stores: { fonts: Store.global(Schema.Struct(Object.fromEntries(fields.map(key => [key,Schema.optional(Schema.String)]))), defaults) },
  i18n:{en,zh},
  setup(ctx) {
    const store = ctx.stores.fonts
    const resolve = localFaces()
    const [faces, setFaces] = createSignal({})
    for (const key of fields) {
      createEffect(() => {
        const name = store.value?.[key] || ''
        let active = true
        onCleanup(() => { active = false })
        if (!name) { setFaces(prev => ({...prev,[key]:undefined})); return }
        resolve(name).then(variants => {
          if (active) setFaces(prev => ({...prev,[key]:{name,variants}}))
        })
      })
    }
    ctx.add(Style, styles)
    ctx.add(Style, () => fontCSS(Object.fromEntries(fields.map(key => [key,faces()[key]?.variants]))) || undefined)
    ctx.add(SettingsPage, {
      id:ctx.id, icon:'outline-text',
      get title() { return ctx.t('title') },
      get entries() {
        return [{id:ctx.id, title:ctx.t('title'), keywords:'font typeface typography Chinese Latin 中英文 字体 代码 等宽'}]
      },
      render:() => settingsPage(ctx,store,faces,resolve),
    })
  },
})
