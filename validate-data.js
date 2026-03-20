#!/usr/bin/env node
/**
 * 数据验证脚本
 * 检查wordData.js和siteConfig.js的完整性和正确性
 * 
 * 使用: node validate-data.js
 */

const fs = require('fs');
const path = require('path');

// 颜色输出
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function validateWordRoots() {
  log('\n📋 验证 WordRoots 数据...', 'blue');
  
  const filePath = path.join(__dirname, 'js', 'wordData.js');
  
  try {
    // 读取文件内容
    let content = fs.readFileSync(filePath, 'utf8');
    
    // 提取WordRoots数组（简单的正则表达式提取）
    const match = content.match(/const WordRoots = \[([\s\S]*?)\];/);
    if (!match) {
      log('✗ 无法找到 WordRoots 数组', 'red');
      return false;
    }
    
    // 使用eval来解析（注意：评估代码，仅用于本地验证）
    const WordRoots = eval(`(${match[0].substring(19)})`);
    
    // 验证项数
    if (WordRoots.length !== 30) {
      log(`✗ WordRoots 应包含 30 个概念，实际: ${WordRoots.length}`, 'red');
      return false;
    }
    log(`✓ 包含 30 个概念`, 'green');
    
    let allValid = true;
    let errorCount = 0;
    
    // 验证每个概念
    WordRoots.forEach((concept, index) => {
      const errors = [];
      
      // 检查必需字段
      if (!concept.id) errors.push('缺少 id');
      if (!concept.root) errors.push('缺少 root（标题）');
      if (!concept.origin) errors.push('缺少 origin（分类）');
      if (!concept.meaning) errors.push('缺少 meaning（定义）');
      if (!concept.description) errors.push('缺少 description（描述）');
      
      // 检查examples
      if (!Array.isArray(concept.examples) || concept.examples.length < 3) {
        errors.push(`examples 应至少包含 3 个项，实际: ${concept.examples?.length || 0}`);
      }
      
      if (concept.examples && Array.isArray(concept.examples)) {
        concept.examples.forEach((ex, exIdx) => {
          if (!ex.word) errors.push(`example[${exIdx}] 缺少 word`);
          if (!ex.meaning) errors.push(`example[${exIdx}] 缺少 meaning`);
          if (!ex.breakdown) errors.push(`example[${exIdx}] 缺少 breakdown`);
          if (!ex.explanation) errors.push(`example[${exIdx}] 缺少 explanation`);
        });
      }
      
      // 检查quiz
      if (!concept.quiz) {
        errors.push('缺少 quiz');
      } else {
        if (!concept.quiz.question) errors.push('quiz 缺少 question');
        if (!Array.isArray(concept.quiz.options) || concept.quiz.options.length !== 4) {
          errors.push(`quiz.options 应包含恰好 4 个选项，实际: ${concept.quiz.options?.length || 0}`);
        }
        if (typeof concept.quiz.correctAnswer !== 'number' || 
            concept.quiz.correctAnswer < 0 || 
            concept.quiz.correctAnswer > 3) {
          errors.push(`quiz.correctAnswer 应在 0-3 之间，实际: ${concept.quiz.correctAnswer}`);
        }
      }
      
      if (errors.length > 0) {
        log(`  ✗ 概念 #${index + 1} (${concept.root}):`, 'red');
        errors.forEach(err => log(`    - ${err}`, 'red'));
        errorCount += errors.length;
        allValid = false;
      }
    });
    
    if (errorCount === 0) {
      log(`✓ 所有 30 个概念数据完整有效`, 'green');
    } else {
      log(`✗ 发现 ${errorCount} 个数据错误`, 'red');
    }
    
    return allValid;
    
  } catch (error) {
    log(`✗ 验证失败: ${error.message}`, 'red');
    return false;
  }
}

function validateSiteConfig() {
  log('\n📋 验证 siteConfig 数据...', 'blue');
  
  const filePath = path.join(__dirname, 'js', 'siteConfig.js');
  
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    
    const match = content.match(/const siteConfig = \{([\s\S]*?)\};/);
    if (!match) {
      log('✗ 无法找到 siteConfig 对象', 'red');
      return false;
    }
    
    // 搜索关键字段
    const hasMode = content.includes('mode:') && content.includes('knowledge');
    const hasHero = content.includes('hero:') && content.includes('title:');
    const hasStats = content.includes('stats:');
    const hasFooter = content.includes('footer:');
    const hasCTA = content.includes('cta:');
    
    let valid = true;
    if (!hasMode) {
      log('✗ 缺少 mode 字段', 'red');
      valid = false;
    } else {
      log('✓ 包含 mode 字段', 'green');
    }
    
    if (!hasHero) {
      log('✗ 缺少 hero 字段', 'red');
      valid = false;
    } else {
      log('✓ 包含 hero 字段', 'green');
    }
    
    if (!hasStats) {
      log('✗ 缺少 stats 字段', 'red');
      valid = false;
    } else {
      log('✓ 包含 stats 字段', 'green');
    }
    
    if (!hasFooter) {
      log('✗ 缺少 footer 字段', 'red');
      valid = false;
    } else {
      log('✓ 包含 footer 字段', 'green');
    }
    
    if (!hasCTA) {
      log('✗ 缺少 cta 字段', 'red');
      valid = false;
    } else {
      log('✓ 包含 cta 字段', 'green');
    }
    
    return valid;
    
  } catch (error) {
    log(`✗ 验证失败: ${error.message}`, 'red');
    return false;
  }
}

function validateHTMLFiles() {
  log('\n📋 验证 HTML 文件...', 'blue');
  
  const htmlFiles = [
    'index.html',
    'learn.html',
    'flashcard.html',
    'roots.html',
    'progress.html',
    'root-detail.html'
  ];
  
  let allValid = true;
  
  htmlFiles.forEach(filename => {
    const filePath = path.join(__dirname, filename);
    
    try {
      if (!fs.existsSync(filePath)) {
        log(`✗ 文件不存在: ${filename}`, 'red');
        allValid = false;
        return;
      }
      
      const content = fs.readFileSync(filePath, 'utf8');
      
      // 检查基本HTML结构
      if (!content.includes('<!DOCTYPE html>')) {
        log(`✗ ${filename}: 缺少 DOCTYPE`, 'red');
        allValid = false;
        return;
      }
      
      if (!content.includes('<html') || !content.includes('</html>')) {
        log(`✗ ${filename}: HTML 结构不完整`, 'red');
        allValid = false;
        return;
      }
      
      // 检查元标签
      if (!content.includes('charset') || !content.includes('viewport')) {
        log(`✗ ${filename}: 缺少必要的元标记`, 'red');
        allValid = false;
        return;
      }
      
      // 检查manifest链接
      if (!content.includes('manifest.json')) {
        log(`⚠ ${filename}: 未链接 manifest.json`, 'yellow');
      }
      
      log(`✓ ${filename} 结构有效`, 'green');
      
    } catch (error) {
      log(`✗ ${filename}: ${error.message}`, 'red');
      allValid = false;
    }
  });
  
  return allValid;
}

function validateManifest() {
  log('\n📋 验证 manifest.json...', 'blue');
  
  const filePath = path.join(__dirname, 'manifest.json');
  
  try {
    if (!fs.existsSync(filePath)) {
      log('✗ manifest.json 不存在', 'red');
      return false;
    }
    
    const content = fs.readFileSync(filePath, 'utf8');
    const manifest = JSON.parse(content);
    
    const requiredFields = ['name', 'short_name', 'start_url', 'display', 'icons'];
    let valid = true;
    
    requiredFields.forEach(field => {
      if (!manifest[field]) {
        log(`✗ 缺少 ${field} 字段`, 'red');
        valid = false;
      }
    });
    
    if (valid) {
      log(`✓ manifest.json 有效`, 'green');
      log(`  - 名称: ${manifest.name}`, 'blue');
      log(`  - 显示模式: ${manifest.display}`, 'blue');
      log(`  - 图标数: ${manifest.icons?.length || 0}`, 'blue');
    }
    
    return valid;
    
  } catch (error) {
    log(`✗ 验证失败: ${error.message}`, 'red');
    return false;
  }
}

function validateCSSFile() {
  log('\n📋 验证 CSS 文件...', 'blue');
  
  const filePath = path.join(__dirname, 'css', 'minimal.css');
  
  try {
    if (!fs.existsSync(filePath)) {
      log('✗ minimal.css 不存在', 'red');
      return false;
    }
    
    const content = fs.readFileSync(filePath, 'utf8');
    
    // 检查CSS变量
    if (!content.includes('--color-accent') || !content.includes('--color-text')) {
      log('✗ 缺少必要的 CSS 变量', 'red');
      return false;
    }
    
    // 检查响应式媒体查询
    if (!content.includes('@media') || !content.includes('768px')) {
      log('✗ 缺少响应式设计媒体查询', 'red');
      return false;
    }
    
    const lines = content.split('\n').length;
    log(`✓ minimal.css 有效 (${lines} 行)`, 'green');
    log(`  - 包含 CSS 变量定义`, 'blue');
    log(`  - 包含响应式媒体查询`, 'blue');
    
    return true;
    
  } catch (error) {
    log(`✗ 验证失败: ${error.message}`, 'red');
    return false;
  }
}

function main() {
  log('\n========================================', 'blue');
  log('  半导体封测工艺学习网站 - 数据验证', 'blue');
  log('========================================\n', 'blue');
  
  const results = {
    wordRoots: validateWordRoots(),
    siteConfig: validateSiteConfig(),
    htmlFiles: validateHTMLFiles(),
    manifest: validateManifest(),
    css: validateCSSFile()
  };
  
  // 总结
  log('\n========================================', 'blue');
  log('  验证结果总结', 'blue');
  log('========================================\n', 'blue');
  
  const totalChecks = Object.keys(results).length;
  const passedChecks = Object.values(results).filter(r => r).length;
  
  Object.entries(results).forEach(([name, passed]) => {
    const status = passed ? '✓' : '✗';
    const color = passed ? 'green' : 'red';
    log(`${status} ${name}`, color);
  });
  
  log(`\n总体: ${passedChecks}/${totalChecks} 项通过验证`, passedChecks === totalChecks ? 'green' : 'yellow');
  
  if (passedChecks === totalChecks) {
    log('\n🎉 所有验证通过！项目已准备好部署。\n', 'green');
    process.exit(0);
  } else {
    log('\n⚠️  请修复上述错误后重试。\n', 'red');
    process.exit(1);
  }
}

// 运行验证
main();
