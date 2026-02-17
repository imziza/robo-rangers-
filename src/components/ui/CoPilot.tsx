'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, BookOpen, Brain, Microscope } from 'lucide-react';
import { Panel } from './Panel';
import { Button } from './Button';
import styles from './CoPilot.module.css';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  type?: 'scholarly' | 'observation' | 'hypothesis';
}

export function CoPilot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Greetings, Researcher. I am the Aletheon Scholarly Co-Pilot. How can I assist with your current excavation data or artifact analysis?',
      type: 'scholarly'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulated AI Response logic
    setTimeout(() => {
      const response: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateMockResponse(input),
        type: Math.random() > 0.5 ? 'hypothesis' : 'scholarly'
      };
      setMessages(prev => [...prev, response]);
      setIsTyping(false);
    }, 1500);
  };

  const generateMockResponse = (query: string) => {
    const q = query.toLowerCase();
    if (q.includes('era') || q.includes('period')) return "Based on the stratigraphic markers and iconographic style, this specimen likely dates to the Late Dynastic Period, specifically the 26th Dynasty (Saite Period), roughly 664–525 BCE.";
    if (q.includes('material')) return "The spectrographic signature suggests a high concentration of lapis lazuli and gold leaf, likely sourced from the Sar-i Sang mines. The binding agent appears to be an organic resin consistent with cedar from the Levant.";
    if (q.includes('purpose') || q.includes('use')) return "Current scholarly consensus suggests this was a votive offering, possibly dedicated to Thoth, as evidenced by the ibis-shaped filigree on the base.";
    return "That is a fascinating observation. I am cross-referencing our database with the Smithsonian archives to find similar specimens from that region. Initial findings suggest a high probability of ritualistic significance.";
  };

  return (
    <>
      <div className={styles.fabWrapper}>
        <motion.button
          className={styles.fab}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Brain size={24} />}
          <div className={styles.fabGlow} />
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={styles.window}
          >
            <Panel variant="glass" className={styles.container}>
              <div className={styles.header}>
                <div className={styles.headerTitle}>
                  <Sparkles size={16} className={styles.headerIcon} />
                  <span>ALETHEON CO-PILOT</span>
                </div>
                <div className={styles.headerStatus}>CORE CONNECTED</div>
              </div>

              <div className={styles.messages} ref={scrollRef}>
                {messages.map((msg) => (
                  <div key={msg.id} className={`${styles.messageWrapper} ${styles[msg.role]}`}>
                    <div className={styles.message}>
                      {msg.type && (
                        <div className={styles.typeBadge}>
                          {msg.type === 'hypothesis' ? <Microscope size={10} /> : <BookOpen size={10} />}
                          {msg.type.toUpperCase()}
                        </div>
                      )}
                      {msg.content}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className={`${styles.messageWrapper} ${styles.assistant}`}>
                    <div className={styles.typing}>
                      <span /><span /><span />
                    </div>
                  </div>
                )}
              </div>

              <div className={styles.inputArea}>
                <input
                  type="text"
                  placeholder="Ask about a specimen or era..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  className={styles.input}
                />
                <button onClick={handleSend} className={styles.sendBtn}>
                  <Send size={18} />
                </button>
              </div>
            </Panel>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
