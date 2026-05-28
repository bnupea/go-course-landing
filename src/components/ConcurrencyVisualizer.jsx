import React, { useState, useEffect } from 'react';
import './ConcurrencyVisualizer.css';

export default function ConcurrencyVisualizer() {
  const [isRunning, setIsRunning] = useState(false);
  const [activeNode, setActiveNode] = useState(null); // 'g1', 'g2', 'ch', 'main'
  const [logs, setLogs] = useState([]);
  const [packetState, setPacketState] = useState({ visible: false, from: '', to: '' });

  const startSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    setActiveNode('main');
    
    const logsSequence = [
      { delay: 0, node: 'main', text: '❯ main: Инициализация горутин...' },
      { delay: 400, node: 'main', text: '❯ main: Создание канала ch := make(chan string)' },
      { delay: 800, node: 'g1', text: '❯ goroutine #1: Запуск воркера A (Сборщик API)' },
      { delay: 1100, node: 'g2', text: '❯ goroutine #2: Запуск воркера B (Парсер Базы)' },
      { delay: 1800, node: 'g1', text: '❯ goroutine #1: Сбор данных завершен. Отправка ch <- "API Data"' },
      { delay: 2000, node: 'packet1', text: '➔ [Канал]: Передача пакета от горутины #1...' },
      { delay: 2600, node: 'ch', text: '❯ channel: Сообщение получено в буфер канала ch' },
      { delay: 3100, node: 'main', text: '❯ main: Получены данные из канала <-ch: "API Data"' },
      { delay: 3800, node: 'g2', text: '❯ goroutine #2: Чтение БД завершено. Отправка ch <- "DB Record"' },
      { delay: 4000, node: 'packet2', text: '➔ [Канал]: Передача пакета от горутины #2...' },
      { delay: 4600, node: 'ch', text: '❯ channel: Сообщение получено в буфер канала ch' },
      { delay: 5100, node: 'main', text: '❯ main: Получены данные из канала <-ch: "DB Record"' },
      { delay: 5600, node: 'main', text: '✔ main: Программа успешно завершена. Затраченное время: 2.02s' }
    ];

    logsSequence.forEach((item) => {
      setTimeout(() => {
        // Update active highlighted node
        if (item.node === 'packet1') {
          setActiveNode('ch');
          setPacketState({ visible: true, from: 'g1', to: 'ch' });
        } else if (item.node === 'packet2') {
          setActiveNode('ch');
          setPacketState({ visible: true, from: 'g2', to: 'ch' });
        } else {
          setActiveNode(item.node);
          setPacketState({ visible: false, from: '', to: '' });
        }
        
        setLogs((prev) => [...prev, item.text]);
        
        if (item.text.startsWith('✔')) {
          setIsRunning(false);
          setActiveNode(null);
        }
      }, item.delay);
    });
  };

  return (
    <div className="visualizer-container">
      <div className="visualizer-header">
        <div className="visualizer-title-bar">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
          <span className="window-title">scheduler_visualizer.go</span>
        </div>
        <div className="visualizer-controls">
          <button 
            className={`btn-simulate ${isRunning ? 'disabled' : ''}`} 
            onClick={startSimulation}
            disabled={isRunning}
          >
            {isRunning ? 'Запуск...' : '▶ Старт'}
          </button>
        </div>
      </div>

      <div className="visualizer-body">
        {/* Interactive Nodes Board */}
        <div className="nodes-board">
          <div className="nodes-row">
            {/* Goroutine 1 */}
            <div className={`node-card ${activeNode === 'g1' ? 'active-g1' : ''}`}>
              <div className="node-icon">
                <span className="pulse-circle"></span>
                G1
              </div>
              <div className="node-info">
                <span className="node-name">Goroutine #1</span>
                <span className="node-status">func fetchAPI()</span>
              </div>
            </div>
            
            {/* Goroutine 2 */}
            <div className={`node-card ${activeNode === 'g2' ? 'active-g2' : ''}`}>
              <div className="node-icon">
                <span className="pulse-circle"></span>
                G2
              </div>
              <div className="node-info">
                <span className="node-name">Goroutine #2</span>
                <span className="node-status">func readDB()</span>
              </div>
            </div>
          </div>

          {/* Central Channel Layer */}
          <div className="channel-layer">
            {/* Connection Lines & Data Packets */}
            {packetState.visible && (
              <div className={`data-packet ${packetState.from === 'g1' ? 'g1-to-ch' : 'g2-to-ch'}`}></div>
            )}
            
            <div className={`channel-node ${activeNode === 'ch' ? 'active-ch' : ''}`}>
              <div className="channel-box">
                <span className="channel-arrow">➡</span>
                <span className="channel-name">Channel [ch]</span>
                <span className="channel-arrow">➡</span>
              </div>
              <span className="channel-buffer">buf: 2 / capacity: 100</span>
            </div>
          </div>

          {/* Main Thread Node */}
          <div className={`node-card main-node ${activeNode === 'main' ? 'active-main' : ''}`}>
            <div className="node-icon">
              <span className="pulse-circle"></span>
              Main
            </div>
            <div className="node-info">
              <span className="node-name">Main Thread</span>
              <span className="node-status">func main() (blocks on channel)</span>
            </div>
          </div>
        </div>

        {/* Real-time Logger Console */}
        <div className="logger-console">
          <div className="console-title">Вывод Симулятора</div>
          <div className="console-lines" id="console-lines">
            {logs.length === 0 ? (
              <div className="console-placeholder">
                ❯ Нажмите кнопку выше для запуска многопоточного процесса Go.<br />
                Вы увидите параллельное выполнение воркеров в реальном времени.
              </div>
            ) : (
              logs.map((log, index) => (
                <div 
                  key={index} 
                  className={`console-line ${log.startsWith('✔') ? 'success' : log.startsWith('➔') ? 'packet' : ''}`}
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
