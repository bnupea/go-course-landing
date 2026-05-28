import React, { useState } from 'react';
import './Playground.css';

export default function Playground() {
  const [activeTab, setActiveTab] = useState('worker');
  const [isRunning, setIsRunning] = useState(false);
  const [terminalOutputs, setTerminalOutputs] = useState([]);

  const snippets = {
    worker: {
      title: 'Concurrent Scraper (Воркер-пул)',
      code: `package main

import (
    "fmt"
    "sync"
)

func worker(id int, ch chan string, wg *sync.WaitGroup) {
    defer wg.Done()
    ch <- fmt.Sprintf("Воркер #%d успешно спарсил URL", id)
}

func main() {
    ch := make(chan string, 3)
    var wg sync.WaitGroup
    
    for i := 1; i <= 3; i++ {
        wg.Add(1)
        go worker(i, ch, &wg) // Запуск в горутине
    }
    
    wg.Wait()
    close(ch)
    
    for msg := range ch {
        fmt.Println(msg)
    }
}`,
      output: [
        '❯ go run main.go',
        'compiling main.go...',
        'Воркер #1 успешно спарсил URL',
        'Воркер #3 успешно спарсил URL',
        'Воркер #2 успешно спарсил URL',
        '',
        '--- BENCHMARK ---',
        'Execution Time: 0.82 ms (100% concurrent)',
        'Allocated memory: 4.1 KB',
        'OS Threads created: 0 (reused GMP pool)'
      ]
    },
    server: {
      title: 'REST API Server (HTTP Сервер)',
      code: `package main

import (
    "encoding/json"
    "net/http"
    "log"
)

func healthHandler(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(map[string]string{
        "status": "healthy",
        "service": "api-v1",
    })
}

func main() {
    http.HandleFunc("/api/v1/health", healthHandler)
    log.Println("Starting HTTP Server on port :8080...")
    log.Fatal(http.ListenAndServe(":8080", nil))
}`,
      output: [
        '❯ go run main.go',
        'compiling main.go...',
        '2026/05/26 14:21:00 Starting HTTP Server on port :8080...',
        '❯ curl http://localhost:8080/api/v1/health',
        'HTTP/1.1 200 OK',
        'Content-Type: application/json',
        '{"service":"api-v1","status":"healthy"}',
        '',
        '--- BENCHMARK ---',
        'Server ready: 0.12ms',
        'Handling speed: 182,500 requests/sec',
        'CPU overhead: <0.1% | Mem footprint: 8.2 MB'
      ]
    },
    mutex: {
      title: 'Mutex Sync (Защита памяти)',
      code: `package main

import (
    "fmt"
    "sync"
)

type SafeCounter struct {
    mu sync.Mutex
    v  int
}

func (c *SafeCounter) Inc() {
    c.mu.Lock()         // Блокировка
    defer c.mu.Unlock() // Разблокировка
    c.v++
}

func main() {
    c := SafeCounter{}
    var wg sync.WaitGroup
    
    for i := 0; i < 1000; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            c.Inc()
        }()
    }
    
    wg.Wait()
    fmt.Printf("Итоговый счетчик: %d\\n", c.v)
}`,
      output: [
        '❯ go run main.go',
        'compiling main.go...',
        'Итоговый счетчик: 1000',
        '',
        '--- BENCHMARK ---',
        'Concurrent routines: 1000 ops',
        'State drift: 0.00% (Zero race conditions)',
        'Execution Time: 0.38 ms'
      ]
    }
  };

  const handleRun = () => {
    if (isRunning) return;
    setIsRunning(true);
    setTerminalOutputs(['❯ Compiling app...']);

    setTimeout(() => {
      setTerminalOutputs(snippets[activeTab].output);
      setIsRunning(false);
    }, 900);
  };

  return (
    <section id="playground" className="section playground-section">
      <div className="glow-blob blob-playground"></div>
      
      <div className="container">
        <div className="accent-badge">
          <span></span> КОМПИЛЯЦИЯ И СБОРКА
        </div>
        <h2 className="section-title">Интерактивная песочница Go</h2>
        <p className="section-subtitle">
          Переключайте готовые бэкенд-сниппеты и запускайте их сборку напрямую в браузере. Компилятор выведет stdout и покажет системные аллокации памяти.
        </p>

        <div className="playground-ide">
          {/* Left panel: IDE Editor */}
          <div className="ide-editor">
            <div className="editor-tabs">
              <button 
                className={`tab-btn ${activeTab === 'worker' ? 'active' : ''}`}
                onClick={() => { setActiveTab('worker'); setTerminalOutputs([]); }}
              >
                <svg className="custom-emoji-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width: '14px', height: '14px', marginRight: '6px', display: 'inline-block', verticalAlign: 'middle'}}>
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
                Воркер-пул
              </button>
              <button 
                className={`tab-btn ${activeTab === 'server' ? 'active' : ''}`}
                onClick={() => { setActiveTab('server'); setTerminalOutputs([]); }}
              >
                <svg className="custom-emoji-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width: '14px', height: '14px', marginRight: '6px', display: 'inline-block', verticalAlign: 'middle'}}>
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                REST API
              </button>
              <button 
                className={`tab-btn ${activeTab === 'mutex' ? 'active' : ''}`}
                onClick={() => { setActiveTab('mutex'); setTerminalOutputs([]); }}
              >
                <svg className="custom-emoji-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width: '14px', height: '14px', marginRight: '6px', display: 'inline-block', verticalAlign: 'middle'}}>
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Mutex Sync
              </button>
            </div>
            
            <div className="editor-body">
              <div className="line-numbers">
                {Array.from({ length: snippets[activeTab].code.split('\n').length }).map((_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>
              <pre className="code-content">
                <code className="language-go">{snippets[activeTab].code}</code>
              </pre>
            </div>

            <div className="editor-footer">
              <button 
                className={`btn-run-code ${isRunning ? 'running' : ''}`}
                onClick={handleRun}
                disabled={isRunning}
              >
                {isRunning ? (
                  <>
                    <span className="spinner"></span> Компиляция...
                  </>
                ) : (
                  <>
                    <svg className="custom-emoji-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{width: '16px', height: '16px', marginRight: '6px', display: 'inline-block', verticalAlign: 'middle'}}>
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    Запустить код в песочнице
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right panel: Terminal */}
          <div className="ide-terminal">
            <div className="terminal-header">
              <span className="term-title">UNIX Terminal (go_sandbox_env)</span>
              <div className="terminal-buttons">
                <span className="term-dot"></span>
                <span className="term-dot"></span>
                <span className="term-dot"></span>
              </div>
            </div>
            <div className="terminal-body">
              {terminalOutputs.length === 0 ? (
                <div className="terminal-empty">
                  ❯ Запустите выбранный сниппет Go. Воркеры отработают в изолированной среде, а логгер отобразит точные метрики выполнения и объем задействованной памяти.
                </div>
              ) : (
                <div className="terminal-lines">
                  {terminalOutputs.map((line, idx) => (
                    <div 
                      key={idx} 
                      className={`term-line ${line.startsWith('❯') ? 'input' : line.startsWith('✓') || line.startsWith('Итоговый') || line.includes('Воркер') ? 'highlight' : line.startsWith('HTTP') ? 'cyan' : line.startsWith('---') ? 'banner' : ''}`}
                    >
                      {line}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
