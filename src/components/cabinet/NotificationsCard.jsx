import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { useLanguage } from '@/lib/i18n.jsx';
import { Bell, Heart, MessageSquare, Loader2, ChevronRight } from 'lucide-react';

export default function NotificationsCard() {
  const { user } = useAuth();
  const { lang } = useLanguage();
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    base44.entities.Notification
      .filter({ recipient_id: user.id }, { sort: '-created_date', limit: 20 })
      .then((page) => {
        const list = page?.items || [];
        setItems(list);
        setUnread(list.filter((n) => !n.read).map((n) => n.id));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
    base44.entities.Notification
      .updateMany({ recipient_id: user.id, read: false }, { $set: { read: true } })
      .catch(() => {});
  }, [user?.id]);

  const linkFor = (n) => (n.item_type === 'factory' ? `/shop/factory/${n.item_id}` : `/product/${n.item_id}`);

  const titleFor = (n) => {
    const actor = n.actor_name || (lang === 'ru' ? 'Пользователь' : 'Корбар');
    if (n.type === 'like') {
      return lang === 'ru' ? `${actor} оценил ваш отзыв` : `${actor} ба шарҳи шумо баҳо дод`;
    }
    return lang === 'ru' ? `${actor} ответил на ваш отзыв` : `${actor} ба шарҳи шумо ҷавоб дод`;
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#111111] border border-black/5 dark:border-white/5 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-black/5 dark:border-white/5">
        <Bell className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
        <h3 className="text-[13px] font-semibold text-[#0A0A0A] dark:text-[#F9F9F9]">
          {lang === 'ru' ? 'Уведомления' : 'Огоҳиномаҳо'}
        </h3>
        {unread.length > 0 && (
          <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#E61D25] text-white text-[10px] font-bold flex items-center justify-center">
            {unread.length > 9 ? '9+' : unread.length}
          </span>
        )}
        <span className="ml-auto text-[10px] text-[#0A0A0A]/35 dark:text-[#F9F9F9]/35">
          {lang === 'ru' ? 'Лайки и ответы' : 'Лайкҳо ва ҷавобҳо'}
        </span>
      </div>

      {loading ? (
        <div className="flex justify-center py-6">
          <Loader2 className="w-4 h-4 text-[#C5A059] animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <p className="text-[12px] text-[#0A0A0A]/40 dark:text-[#F9F9F9]/40 text-center py-5">
          {lang === 'ru' ? 'Пока нет уведомлений' : 'Ҳоло огоҳинома нест'}
        </p>
      ) : (
        <div className="max-h-[280px] overflow-y-auto divide-y divide-black/5 dark:divide-white/5">
          {items.map((n) => {
            const isUnread = unread.includes(n.id);
            const Icon = n.type === 'like' ? Heart : MessageSquare;
            return (
              <Link
                key={n.id}
                to={linkFor(n)}
                className={`flex items-center gap-2.5 px-4 py-2 transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.03] ${
                  isUnread ? 'bg-[#C5A059]/5' : ''
                }`}
              >
                <div className="w-7 h-7 rounded-full overflow-hidden bg-gradient-to-br from-[#E61D25] to-[#C5A059] flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0">
                  {n.actor_avatar
                    ? <img src={n.actor_avatar} alt="" className="w-full h-full object-cover" />
                    : (n.actor_name || '?').charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] text-[#0A0A0A] dark:text-[#F9F9F9] leading-tight truncate">
                    <Icon className={`w-3 h-3 inline mr-1 -mt-0.5 ${n.type === 'like' ? 'text-[#E61D25]' : 'text-[#C5A059]'}`} />
                    {titleFor(n)}
                  </p>
                  <p className="text-[10.5px] text-[#0A0A0A]/40 dark:text-[#F9F9F9]/40 truncate mt-0.5">
                    {new Date(n.created_date).toLocaleString(lang === 'tj' ? 'tg-TJ' : 'ru-RU', {
                      day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit',
                    })}
                    {n.text ? ` · «${n.text}»` : ''}
                  </p>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}