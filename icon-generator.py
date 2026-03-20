#!/usr/bin/env python3
"""
生成PWA应用图标的脚本
要求：PIL (Python Imaging Library)
安装：pip install Pillow

使用：
python icon-generator.py
"""

from PIL import Image, ImageDraw, ImageFont
import os

def generate_icons():
    """生成192x192和512x512的应用图标"""
    
    sizes = [192, 512]
    output_dir = os.path.dirname(os.path.abspath(__file__))
    
    for size in sizes:
        # 创建图像
        image = Image.new(
            'RGB',
            (size, size),
            color='#FBBF24'  # 黄色背景
        )
        
        draw = ImageDraw.Draw(image)
        
        # 尝试使用系统字体，如果找不到就使用默认字体
        try:
            # Windows
            font = ImageFont.truetype('arial.ttf', int(size * 0.4))
        except:
            try:
                # macOS
                font = ImageFont.truetype('/Library/Fonts/Arial.ttf', int(size * 0.4))
            except:
                try:
                    # Linux
                    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', int(size * 0.4))
                except:
                    # 使用默认字体
                    font = ImageFont.load_default()
        
        # 绘制中文文本 "封测"
        text = "🔧"  # 使用emoji替代
        
        # 获取文本尺寸
        bbox = draw.textbbox((0, 0), text, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        
        # 居中放置
        x = (size - text_width) // 2
        y = (size - text_height) // 2
        
        # 绘制文本（使用深灰色）
        draw.text(
            (x, y),
            text,
            fill='#0F172A',
            font=font
        )
        
        # 保存文件
        output_path = os.path.join(output_dir, f'icon-{size}.png')
        image.save(output_path, 'PNG')
        print(f'✓ 生成成功: {output_path}')

if __name__ == '__main__':
    print('正在生成PWA应用图标...')
    try:
        generate_icons()
        print('\n✓ 所有图标生成完毕！')
    except Exception as e:
        print(f'\n✗ 生成失败: {e}')
        print('\n提示：请确保已安装 Pillow 库')
        print('安装命令：pip install Pillow')
