#!/usr/bin/env python3
"""
VPP应用后端服务
提供静态文件服务
"""

from flask import Flask, send_from_directory, jsonify
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

# 获取当前文件所在目录的绝对路径
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

@app.route('/')
def index():
    """主页 - 返回index.html"""
    return send_from_directory(BASE_DIR, 'index.html')

@app.route('/<filename>')
def static_files(filename):
    """服务静态文件"""
    return send_from_directory(BASE_DIR, filename)

@app.route('/api/health')
def health_check():
    """健康检查接口"""
    return jsonify({"status": "ok", "message": "VPP服务正常运行"})

@app.route('/api/version')
def version():
    """版本信息接口"""
    return jsonify({
        "version": "1.0.0",
        "name": "VPP应用",
        "description": "VPP静态文件服务"
    })

if __name__ == '__main__':
    print("🚀 启动VPP应用服务...")
    print(f"📁 应用目录: {BASE_DIR}")
    app.run(host='127.0.0.1', port=5003, debug=False)
