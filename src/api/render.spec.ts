import { describe, expect, it } from 'vitest'
import { renderOutput } from './render'

describe('renderOutput', () => {
  it('substitutes simple {{key}}', () => {
    const out = renderOutput('### 角色\n\n{{role}}\n', { role: '工程师' })
    expect(out).toBe('### 角色\n\n工程师\n')
  })

  it('drops {{#key}}…{{/key}} block when value is empty', () => {
    const tpl = '### A\n\n{{a}}\n\n{{#b}}### B\n\n{{b}}\n{{/b}}'
    const out = renderOutput(tpl, { a: 'aa', b: '' })
    expect(out).toBe('### A\n\naa\n')
  })

  it('keeps {{#key}}…{{/key}} block when value is non-empty', () => {
    const tpl = '{{#b}}### B\n\n{{b}}\n{{/b}}'
    const out = renderOutput(tpl, { b: 'value' })
    expect(out).toBe('### B\n\nvalue\n')
  })

  it('collapses 3+ blank lines down to 2', () => {
    const out = renderOutput('a\n\n\n\n\nb', {})
    expect(out).toBe('a\n\nb\n')
  })

  it('trims and adds a single trailing newline', () => {
    expect(renderOutput('  \n\nhello\n\n  ', {})).toBe('hello\n')
  })

  it('substitutes missing keys to empty string', () => {
    expect(renderOutput('x={{missing}}', {})).toBe('x=\n')
  })

  it('handles a realistic Bug template with mixed required + optional fields', () => {
    const tpl = `## Bug 报告

- **严重程度**：{{severity}}
{{#modules}}- **涉及模块**：{{modules}}
{{/modules}}

### Bug 描述

{{bug_description}}

{{#reproduction_steps}}
### 复现步骤

{{reproduction_steps}}
{{/reproduction_steps}}
`
    const out = renderOutput(tpl, {
      severity: '严重',
      modules: 'API 层、数据库',
      bug_description: '订单创建偶发返回 500',
      reproduction_steps: '',
    })
    expect(out).toContain('- **严重程度**：严重')
    expect(out).toContain('- **涉及模块**：API 层、数据库')
    expect(out).toContain('### Bug 描述')
    expect(out).not.toContain('### 复现步骤')
  })
})
