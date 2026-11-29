import type { Locale } from './types';

type Dict = Record<string, string>;

const ptBR: Dict = {
  'protocol.history.title': 'Histórico',
  'protocol.history.subtitle': 'Hashes de transações registrados neste navegador.',
  'protocol.history.count': 'Hashes registrados',
  'protocol.history.found': '{count} hash(s) encontrados',
  'protocol.history.empty': 'Nenhum hash registrado ainda. Após uma transação confirmada, o NV Protocol poderá exibi-lo aqui neste dispositivo.',
  'protocol.history.copy': 'Copiar hash',
  'protocol.history.copied': 'Hash copiado',
  'protocol.reports.title': 'Relatórios',
  'protocol.reports.subtitle': 'Registro local de ações do aplicativo, com exportação para auditoria pessoal.',
  'protocol.reports.actions': 'Ações registradas',
  'protocol.reports.hashes': 'Hashes de transação',
  'protocol.reports.agent': 'NV Agent / NV News',
  'protocol.reports.markets': 'Global Markets',
  'protocol.reports.activity': 'Registro de atividade',
  'protocol.reports.description': 'Inclui navegação, carteira, swaps e bridges confirmados, ações do agente e consultas de mercado registradas neste dispositivo.',
  'protocol.reports.export': 'Exportar JSON',
  'protocol.reports.clear': 'Limpar',
  'protocol.reports.filter': 'Filtrar registros',
  'protocol.reports.all': 'Todas as categorias',
  'protocol.reports.wallet': 'Carteira',
  'protocol.reports.swap': 'Swap',
  'protocol.reports.bridge': 'Bridge',
  'protocol.reports.nvAgent': 'NV Agent',
  'protocol.reports.nvNews': 'NV News',
  'protocol.reports.globalMarkets': 'Global Markets',
  'protocol.reports.navigation': 'Navegação',
  'protocol.reports.system': 'Sistema',
  'protocol.reports.noRecords': 'Não há registros para este filtro.',
  'protocol.reports.exported': 'Relatório exportado',
  'protocol.reports.confirmClear': 'Apagar o histórico de atividades salvo neste navegador? Esta ação não pode ser desfeita.',
  'protocol.reports.privacy': 'Privacidade: os registros permanecem no armazenamento local deste navegador. Eles não são enviados automaticamente a um servidor nem sincronizados entre dispositivos.',
  'protocol.settings.title': 'Configurações',
  'protocol.settings.subtitle': 'Personalize sua experiência. As preferências ficam salvas neste navegador.',
  'protocol.settings.preferences': 'Preferências de interface',
  'protocol.settings.compact': 'Interface compacta',
  'protocol.settings.compactDesc': 'Reduz o espaçamento entre elementos para aproveitar melhor a tela.',
  'protocol.settings.motion': 'Reduzir animações',
  'protocol.settings.motionDesc': 'Diminui os movimentos e efeitos animados da interface.',
  'protocol.settings.security': 'Mostrar lembretes de segurança',
  'protocol.settings.securityDesc': 'Exibe lembretes importantes antes de operações sensíveis.',
  'protocol.settings.securityNotice': 'Nunca compartilhe sua frase-semente ou chave privada. Confira os detalhes de cada transação antes de aprová-la na carteira.',
  'protocol.settings.goat': 'Um modo especial está sendo preparado.',
  'protocol.settings.comingSoon': 'EM BREVE',
  'protocol.settings.safe': 'Configuração segura',
  'protocol.settings.safeDesc': 'Estas opções alteram apenas a experiência visual. Elas não modificam redes, permissões ou regras de transação.',
  'protocol.help.title': 'Ajuda',
  'protocol.help.subtitle': 'Um guia rápido para começar a usar o NV Protocol.',
  'protocol.help.tutorial': 'Mini tutorial',
  'protocol.help.contact': 'Fale conosco',
  'protocol.help.contactDesc': 'Dúvidas, problemas ou sugestões.',
  'protocol.help.dashboard': 'Conheça o Dashboard',
  'protocol.help.dashboardDesc': 'Acompanhe indicadores de mercado, ativos, TVL e informações disponíveis.',
  'protocol.help.wallet': 'Conecte sua carteira',
  'protocol.help.walletDesc': 'Acesse Carteira e conecte uma carteira compatível. Confira a rede, o endereço e os dados exibidos.',
  'protocol.help.swapBridge': 'Use Swap e Bridge com atenção',
  'protocol.help.swapBridgeDesc': 'Confira o ativo, o valor e a rede de destino. Transações reais precisam ser aprovadas na carteira; a disponibilidade depende das redes e dos ativos suportados.',
  'protocol.help.agent': 'Consulte NV Agent e NV News',
  'protocol.help.agentDesc': 'Use o agente para explorar as informações disponíveis e consulte as fontes originais para verificar o contexto.',
  'protocol.help.history': 'Consulte Histórico e Relatórios',
  'protocol.help.historyDesc': 'Veja hashes e eventos registrados pelo navegador. O registro local pode não incluir ações feitas fora do aplicativo ou antes da disponibilidade do recurso.',
  'protocol.help.security': 'Segurança em primeiro lugar',
  'protocol.help.securityDesc': 'Nunca compartilhe sua frase-semente ou chave privada. Revise cuidadosamente os dados antes de aprovar qualquer transação.'
};

const en: Dict = {
  'protocol.history.title': 'History',
  'protocol.history.subtitle': 'Transaction hashes recorded in this browser.',
  'protocol.history.count': 'Recorded hashes',
  'protocol.history.found': '{count} hash(es) found',
  'protocol.history.empty': 'No hashes have been recorded yet. After a confirmed transaction, NV Protocol may display it here on this device.',
  'protocol.history.copy': 'Copy hash',
  'protocol.history.copied': 'Hash copied',
  'protocol.reports.title': 'Reports',
  'protocol.reports.subtitle': 'Local record of app activity, with export for personal auditing.',
  'protocol.reports.actions': 'Recorded actions',
  'protocol.reports.hashes': 'Transaction hashes',
  'protocol.reports.agent': 'NV Agent / NV News',
  'protocol.reports.markets': 'Global Markets',
  'protocol.reports.activity': 'Activity log',
  'protocol.reports.description': 'Includes navigation, wallet activity, confirmed swaps and bridges, agent actions, and market queries recorded on this device.',
  'protocol.reports.export': 'Export JSON',
  'protocol.reports.clear': 'Clear',
  'protocol.reports.filter': 'Filter records',
  'protocol.reports.all': 'All categories',
  'protocol.reports.wallet': 'Wallet',
  'protocol.reports.swap': 'Swap',
  'protocol.reports.bridge': 'Bridge',
  'protocol.reports.nvAgent': 'NV Agent',
  'protocol.reports.nvNews': 'NV News',
  'protocol.reports.globalMarkets': 'Global Markets',
  'protocol.reports.navigation': 'Navigation',
  'protocol.reports.system': 'System',
  'protocol.reports.noRecords': 'There are no records for this filter.',
  'protocol.reports.exported': 'Report exported',
  'protocol.reports.confirmClear': 'Delete the activity history saved in this browser? This action cannot be undone.',
  'protocol.reports.privacy': 'Privacy: records remain in this browser’s local storage. They are not automatically sent to a server or synced between devices.',
  'protocol.settings.title': 'Settings',
  'protocol.settings.subtitle': 'Customize your experience. Preferences are saved in this browser.',
  'protocol.settings.preferences': 'Interface preferences',
  'protocol.settings.compact': 'Compact interface',
  'protocol.settings.compactDesc': 'Reduces spacing between elements to make better use of the screen.',
  'protocol.settings.motion': 'Reduce animations',
  'protocol.settings.motionDesc': 'Reduces interface movement and animated effects.',
  'protocol.settings.security': 'Show security reminders',
  'protocol.settings.securityDesc': 'Displays important reminders before sensitive operations.',
  'protocol.settings.securityNotice': 'Never share your seed phrase or private key. Check transaction details before approving them in your wallet.',
  'protocol.settings.goat': 'A special mode is being prepared.',
  'protocol.settings.comingSoon': 'COMING SOON',
  'protocol.settings.safe': 'Safe configuration',
  'protocol.settings.safeDesc': 'These options only change the visual experience. They do not modify networks, permissions, or transaction rules.',
  'protocol.help.title': 'Help',
  'protocol.help.subtitle': 'A quick guide to getting started with NV Protocol.',
  'protocol.help.tutorial': 'Quick tutorial',
  'protocol.help.contact': 'Contact us',
  'protocol.help.contactDesc': 'Questions, issues, or suggestions.',
  'protocol.help.dashboard': 'Explore the Dashboard',
  'protocol.help.dashboardDesc': 'Track market indicators, assets, TVL, and available information.',
  'protocol.help.wallet': 'Connect your wallet',
  'protocol.help.walletDesc': 'Open Wallet and connect a compatible wallet. Verify the network, address, and displayed information.',
  'protocol.help.swapBridge': 'Use Swap and Bridge carefully',
  'protocol.help.swapBridgeDesc': 'Review the asset, amount, and destination network. Real transactions require wallet approval; availability depends on supported networks and assets.',
  'protocol.help.agent': 'Explore NV Agent and NV News',
  'protocol.help.agentDesc': 'Use the agent to explore available information and consult original sources to verify the context.',
  'protocol.help.history': 'Review History and Reports',
  'protocol.help.historyDesc': 'View hashes and events recorded by the browser. Local records may not include actions performed outside the app or before the feature became available.',
  'protocol.help.security': 'Security first',
  'protocol.help.securityDesc': 'Never share your seed phrase or private key. Carefully review all details before approving a transaction.'
};

const es: Dict = {
  'protocol.history.title': 'Historial', 'protocol.history.subtitle': 'Hashes de transacciones registrados en este navegador.', 'protocol.history.count': 'Hashes registrados', 'protocol.history.found': '{count} hash(s) encontrados', 'protocol.history.empty': 'Aún no hay hashes registrados. Después de una transacción confirmada, NV Protocol podrá mostrarla aquí en este dispositivo.', 'protocol.history.copy': 'Copiar hash', 'protocol.history.copied': 'Hash copiado',
  'protocol.reports.title': 'Informes', 'protocol.reports.subtitle': 'Registro local de la actividad de la aplicación, con exportación para auditoría personal.', 'protocol.reports.actions': 'Acciones registradas', 'protocol.reports.hashes': 'Hashes de transacción', 'protocol.reports.agent': 'NV Agent / NV News', 'protocol.reports.markets': 'Global Markets', 'protocol.reports.activity': 'Registro de actividad', 'protocol.reports.description': 'Incluye navegación, actividad de la cartera, swaps y bridges confirmados, acciones del agente y consultas de mercado registradas en este dispositivo.', 'protocol.reports.export': 'Exportar JSON', 'protocol.reports.clear': 'Borrar', 'protocol.reports.filter': 'Filtrar registros', 'protocol.reports.all': 'Todas las categorías', 'protocol.reports.wallet': 'Cartera', 'protocol.reports.swap': 'Swap', 'protocol.reports.bridge': 'Bridge', 'protocol.reports.nvAgent': 'NV Agent', 'protocol.reports.nvNews': 'NV News', 'protocol.reports.globalMarkets': 'Global Markets', 'protocol.reports.navigation': 'Navegación', 'protocol.reports.system': 'Sistema', 'protocol.reports.noRecords': 'No hay registros para este filtro.', 'protocol.reports.exported': 'Informe exportado', 'protocol.reports.confirmClear': '¿Eliminar el historial de actividad guardado en este navegador? Esta acción no se puede deshacer.', 'protocol.reports.privacy': 'Privacidad: los registros permanecen en el almacenamiento local de este navegador. No se envían automáticamente a un servidor ni se sincronizan entre dispositivos.',
  'protocol.settings.title': 'Configuración', 'protocol.settings.subtitle': 'Personaliza tu experiencia. Las preferencias se guardan en este navegador.', 'protocol.settings.preferences': 'Preferencias de interfaz', 'protocol.settings.compact': 'Interfaz compacta', 'protocol.settings.compactDesc': 'Reduce el espacio entre elementos para aprovechar mejor la pantalla.', 'protocol.settings.motion': 'Reducir animaciones', 'protocol.settings.motionDesc': 'Reduce los movimientos y efectos animados de la interfaz.', 'protocol.settings.security': 'Mostrar recordatorios de seguridad', 'protocol.settings.securityDesc': 'Muestra recordatorios importantes antes de operaciones sensibles.', 'protocol.settings.securityNotice': 'Nunca compartas tu frase semilla ni tu clave privada. Comprueba los detalles de cada transacción antes de aprobarla en tu cartera.', 'protocol.settings.goat': 'Se está preparando un modo especial.', 'protocol.settings.comingSoon': 'PRÓXIMAMENTE', 'protocol.settings.safe': 'Configuración segura', 'protocol.settings.safeDesc': 'Estas opciones solo cambian la experiencia visual. No modifican redes, permisos ni reglas de transacción.',
  'protocol.help.title': 'Ayuda', 'protocol.help.subtitle': 'Una guía rápida para empezar a usar NV Protocol.', 'protocol.help.tutorial': 'Guía rápida', 'protocol.help.contact': 'Contáctanos', 'protocol.help.contactDesc': 'Preguntas, problemas o sugerencias.', 'protocol.help.dashboard': 'Conoce el Dashboard', 'protocol.help.dashboardDesc': 'Consulta indicadores de mercado, activos, TVL e información disponible.', 'protocol.help.wallet': 'Conecta tu cartera', 'protocol.help.walletDesc': 'Abre Wallet y conecta una cartera compatible. Verifica la red, la dirección y los datos mostrados.', 'protocol.help.swapBridge': 'Usa Swap y Bridge con cuidado', 'protocol.help.swapBridgeDesc': 'Comprueba el activo, el importe y la red de destino. Las transacciones reales requieren aprobación en la cartera; la disponibilidad depende de las redes y los activos compatibles.', 'protocol.help.agent': 'Consulta NV Agent y NV News', 'protocol.help.agentDesc': 'Usa el agente para explorar la información disponible y consulta las fuentes originales para verificar el contexto.', 'protocol.help.history': 'Consulta Historial e Informes', 'protocol.help.historyDesc': 'Consulta hashes y eventos registrados por el navegador. El registro local puede no incluir acciones realizadas fuera de la aplicación o antes de que la función estuviera disponible.', 'protocol.help.security': 'La seguridad es lo primero', 'protocol.help.securityDesc': 'Nunca compartas tu frase semilla ni tu clave privada. Revisa cuidadosamente los datos antes de aprobar cualquier transacción.'
};

const fr: Dict = {
  'protocol.history.title': 'Historique', 'protocol.history.subtitle': 'Hashes de transactions enregistrés dans ce navigateur.', 'protocol.history.count': 'Hashes enregistrés', 'protocol.history.found': '{count} hash(es) trouvé(s)', 'protocol.history.empty': 'Aucun hash enregistré pour le moment. Après une transaction confirmée, NV Protocol pourra l’afficher ici sur cet appareil.', 'protocol.history.copy': 'Copier le hash', 'protocol.history.copied': 'Hash copié',
  'protocol.reports.title': 'Rapports', 'protocol.reports.subtitle': 'Registre local des activités de l’application, avec export pour audit personnel.', 'protocol.reports.actions': 'Actions enregistrées', 'protocol.reports.hashes': 'Hashes de transaction', 'protocol.reports.agent': 'NV Agent / NV News', 'protocol.reports.markets': 'Global Markets', 'protocol.reports.activity': 'Journal d’activité', 'protocol.reports.description': 'Inclut la navigation, le portefeuille, les swaps et bridges confirmés, les actions de l’agent et les consultations des marchés enregistrées sur cet appareil.', 'protocol.reports.export': 'Exporter en JSON', 'protocol.reports.clear': 'Effacer', 'protocol.reports.filter': 'Filtrer les entrées', 'protocol.reports.all': 'Toutes les catégories', 'protocol.reports.wallet': 'Portefeuille', 'protocol.reports.swap': 'Swap', 'protocol.reports.bridge': 'Bridge', 'protocol.reports.nvAgent': 'NV Agent', 'protocol.reports.nvNews': 'NV News', 'protocol.reports.globalMarkets': 'Global Markets', 'protocol.reports.navigation': 'Navigation', 'protocol.reports.system': 'Système', 'protocol.reports.noRecords': 'Aucune entrée pour ce filtre.', 'protocol.reports.exported': 'Rapport exporté', 'protocol.reports.confirmClear': 'Supprimer l’historique d’activité enregistré dans ce navigateur ? Cette action est irréversible.', 'protocol.reports.privacy': 'Confidentialité : les données restent dans le stockage local de ce navigateur. Elles ne sont pas automatiquement envoyées à un serveur ni synchronisées entre appareils.',
  'protocol.settings.title': 'Paramètres', 'protocol.settings.subtitle': 'Personnalisez votre expérience. Les préférences sont enregistrées dans ce navigateur.', 'protocol.settings.preferences': 'Préférences de l’interface', 'protocol.settings.compact': 'Interface compacte', 'protocol.settings.compactDesc': 'Réduit l’espacement entre les éléments pour mieux utiliser l’écran.', 'protocol.settings.motion': 'Réduire les animations', 'protocol.settings.motionDesc': 'Réduit les mouvements et les effets animés de l’interface.', 'protocol.settings.security': 'Afficher les rappels de sécurité', 'protocol.settings.securityDesc': 'Affiche des rappels importants avant les opérations sensibles.', 'protocol.settings.securityNotice': 'Ne partagez jamais votre phrase de récupération ni votre clé privée. Vérifiez les détails de chaque transaction avant de l’approuver dans votre portefeuille.', 'protocol.settings.goat': 'Un mode spécial est en préparation.', 'protocol.settings.comingSoon': 'BIENTÔT', 'protocol.settings.safe': 'Configuration sécurisée', 'protocol.settings.safeDesc': 'Ces options modifient uniquement l’expérience visuelle. Elles ne changent ni les réseaux, ni les autorisations, ni les règles de transaction.',
  'protocol.help.title': 'Aide', 'protocol.help.subtitle': 'Un guide rapide pour commencer à utiliser NV Protocol.', 'protocol.help.tutorial': 'Guide rapide', 'protocol.help.contact': 'Nous contacter', 'protocol.help.contactDesc': 'Questions, problèmes ou suggestions.', 'protocol.help.dashboard': 'Découvrez le Dashboard', 'protocol.help.dashboardDesc': 'Suivez les indicateurs de marché, les actifs, la TVL et les informations disponibles.', 'protocol.help.wallet': 'Connectez votre portefeuille', 'protocol.help.walletDesc': 'Ouvrez Wallet et connectez un portefeuille compatible. Vérifiez le réseau, l’adresse et les informations affichées.', 'protocol.help.swapBridge': 'Utilisez Swap et Bridge avec prudence', 'protocol.help.swapBridgeDesc': 'Vérifiez l’actif, le montant et le réseau de destination. Les transactions réelles nécessitent une approbation dans le portefeuille ; la disponibilité dépend des réseaux et actifs pris en charge.', 'protocol.help.agent': 'Consultez NV Agent et NV News', 'protocol.help.agentDesc': 'Utilisez l’agent pour explorer les informations disponibles et consultez les sources originales pour vérifier le contexte.', 'protocol.help.history': 'Consultez Historique et Rapports', 'protocol.help.historyDesc': 'Consultez les hashes et événements enregistrés par le navigateur. Le registre local peut ne pas inclure les actions effectuées hors de l’application ou avant la disponibilité de la fonction.', 'protocol.help.security': 'La sécurité avant tout', 'protocol.help.securityDesc': 'Ne partagez jamais votre phrase de récupération ni votre clé privée. Vérifiez soigneusement les informations avant d’approuver une transaction.'
};

const zh: Dict = {
  'protocol.history.title': '历史记录', 'protocol.history.subtitle': '此浏览器记录的交易哈希。', 'protocol.history.count': '已记录的哈希', 'protocol.history.found': '找到 {count} 个哈希', 'protocol.history.empty': '目前尚无记录的哈希。交易确认后，NV Protocol 可能会在此设备上显示记录。', 'protocol.history.copy': '复制哈希', 'protocol.history.copied': '哈希已复制',
  'protocol.reports.title': '报告', 'protocol.reports.subtitle': '应用活动的本地记录，可导出用于个人审计。', 'protocol.reports.actions': '已记录操作', 'protocol.reports.hashes': '交易哈希', 'protocol.reports.agent': 'NV Agent / NV News', 'protocol.reports.markets': 'Global Markets', 'protocol.reports.activity': '活动记录', 'protocol.reports.description': '包括此设备记录的导航、钱包活动、已确认的 Swap 和 Bridge、代理操作及市场查询。', 'protocol.reports.export': '导出 JSON', 'protocol.reports.clear': '清除', 'protocol.reports.filter': '筛选记录', 'protocol.reports.all': '所有类别', 'protocol.reports.wallet': '钱包', 'protocol.reports.swap': 'Swap', 'protocol.reports.bridge': 'Bridge', 'protocol.reports.nvAgent': 'NV Agent', 'protocol.reports.nvNews': 'NV News', 'protocol.reports.globalMarkets': 'Global Markets', 'protocol.reports.navigation': '导航', 'protocol.reports.system': '系统', 'protocol.reports.noRecords': '此筛选条件下没有记录。', 'protocol.reports.exported': '报告已导出', 'protocol.reports.confirmClear': '确定删除此浏览器中保存的活动记录吗？此操作无法撤销。', 'protocol.reports.privacy': '隐私：记录保存在此浏览器的本地存储中，不会自动发送到服务器，也不会在设备之间同步。',
  'protocol.settings.title': '设置', 'protocol.settings.subtitle': '自定义使用体验。偏好设置保存在此浏览器中。', 'protocol.settings.preferences': '界面偏好', 'protocol.settings.compact': '紧凑界面', 'protocol.settings.compactDesc': '缩小元素间距，更充分地利用屏幕空间。', 'protocol.settings.motion': '减少动画', 'protocol.settings.motionDesc': '减少界面移动和动画效果。', 'protocol.settings.security': '显示安全提醒', 'protocol.settings.securityDesc': '在敏感操作前显示重要提醒。', 'protocol.settings.securityNotice': '切勿分享助记词或私钥。通过钱包批准交易前，请检查交易详情。', 'protocol.settings.goat': '特殊模式正在准备中。', 'protocol.settings.comingSoon': '即将推出', 'protocol.settings.safe': '安全设置', 'protocol.settings.safeDesc': '这些选项仅改变视觉体验，不会更改网络、权限或交易规则。',
  'protocol.help.title': '帮助', 'protocol.help.subtitle': 'NV Protocol 入门快速指南。', 'protocol.help.tutorial': '快速教程', 'protocol.help.contact': '联系我们', 'protocol.help.contactDesc': '问题、故障或建议。', 'protocol.help.dashboard': '了解 Dashboard', 'protocol.help.dashboardDesc': '查看市场指标、资产、TVL 和可用信息。', 'protocol.help.wallet': '连接钱包', 'protocol.help.walletDesc': '打开 Wallet 并连接兼容的钱包。请核对网络、地址和显示的信息。', 'protocol.help.swapBridge': '谨慎使用 Swap 和 Bridge', 'protocol.help.swapBridgeDesc': '检查资产、金额和目标网络。真实交易需要在钱包中批准；可用性取决于受支持的网络和资产。', 'protocol.help.agent': '查看 NV Agent 和 NV News', 'protocol.help.agentDesc': '使用代理探索可用信息，并查阅原始来源以核实背景。', 'protocol.help.history': '查看历史记录和报告', 'protocol.help.historyDesc': '查看浏览器记录的哈希和事件。本地记录可能不包括在应用外执行或功能启用前的操作。', 'protocol.help.security': '安全第一', 'protocol.help.securityDesc': '切勿分享助记词或私钥。批准任何交易前，请仔细核对所有信息。'
};

const ja: Dict = {
  'protocol.history.title': '履歴', 'protocol.history.subtitle': 'このブラウザーに記録されたトランザクションハッシュ。', 'protocol.history.count': '記録済みハッシュ', 'protocol.history.found': '{count} 件のハッシュが見つかりました', 'protocol.history.empty': '記録されたハッシュはまだありません。トランザクションの確認後、このデバイスに表示される場合があります。', 'protocol.history.copy': 'ハッシュをコピー', 'protocol.history.copied': 'ハッシュをコピーしました',
  'protocol.reports.title': 'レポート', 'protocol.reports.subtitle': '個人監査用にエクスポートできる、アプリ操作のローカル記録です。', 'protocol.reports.actions': '記録された操作', 'protocol.reports.hashes': 'トランザクションハッシュ', 'protocol.reports.agent': 'NV Agent / NV News', 'protocol.reports.markets': 'Global Markets', 'protocol.reports.activity': 'アクティビティログ', 'protocol.reports.description': 'このデバイスに記録された画面移動、ウォレット操作、確認済みの Swap と Bridge、エージェント操作、市場検索が含まれます。', 'protocol.reports.export': 'JSON をエクスポート', 'protocol.reports.clear': '消去', 'protocol.reports.filter': '記録を絞り込む', 'protocol.reports.all': 'すべてのカテゴリ', 'protocol.reports.wallet': 'ウォレット', 'protocol.reports.swap': 'Swap', 'protocol.reports.bridge': 'Bridge', 'protocol.reports.nvAgent': 'NV Agent', 'protocol.reports.nvNews': 'NV News', 'protocol.reports.globalMarkets': 'Global Markets', 'protocol.reports.navigation': 'ナビゲーション', 'protocol.reports.system': 'システム', 'protocol.reports.noRecords': 'この条件に一致する記録はありません。', 'protocol.reports.exported': 'レポートをエクスポートしました', 'protocol.reports.confirmClear': 'このブラウザーに保存されたアクティビティ履歴を削除しますか？この操作は取り消せません。', 'protocol.reports.privacy': 'プライバシー：記録はこのブラウザーのローカルストレージに保存され、自動的にサーバーへ送信されたり、デバイス間で同期されたりしません。',
  'protocol.settings.title': '設定', 'protocol.settings.subtitle': '利用環境をカスタマイズできます。設定はこのブラウザーに保存されます。', 'protocol.settings.preferences': 'インターフェース設定', 'protocol.settings.compact': 'コンパクト表示', 'protocol.settings.compactDesc': '要素間の余白を減らし、画面を有効活用します。', 'protocol.settings.motion': 'アニメーションを減らす', 'protocol.settings.motionDesc': '画面の動きやアニメーション効果を抑えます。', 'protocol.settings.security': 'セキュリティ通知を表示', 'protocol.settings.securityDesc': '重要な操作の前にセキュリティ通知を表示します。', 'protocol.settings.securityNotice': 'シードフレーズや秘密鍵を他人に共有しないでください。ウォレットで承認する前に取引内容を確認してください。', 'protocol.settings.goat': '特別なモードを準備中です。', 'protocol.settings.comingSoon': '近日公開', 'protocol.settings.safe': '安全な設定', 'protocol.settings.safeDesc': 'これらの設定は表示方法のみを変更し、ネットワーク、権限、取引ルールには影響しません。',
  'protocol.help.title': 'ヘルプ', 'protocol.help.subtitle': 'NV Protocol の利用を始めるための簡単なガイドです。', 'protocol.help.tutorial': 'クイックガイド', 'protocol.help.contact': 'お問い合わせ', 'protocol.help.contactDesc': '質問、問題、提案はこちら。', 'protocol.help.dashboard': 'Dashboard を確認する', 'protocol.help.dashboardDesc': '市場指標、資産、TVL、利用可能な情報を確認できます。', 'protocol.help.wallet': 'ウォレットを接続する', 'protocol.help.walletDesc': 'Wallet を開き、対応するウォレットを接続します。ネットワーク、アドレス、表示情報を確認してください。', 'protocol.help.swapBridge': 'Swap と Bridge を慎重に利用する', 'protocol.help.swapBridgeDesc': '資産、金額、送信先ネットワークを確認してください。実際の取引にはウォレットでの承認が必要です。利用可否は対応ネットワークと資産によって異なります。', 'protocol.help.agent': 'NV Agent と NV News を確認する', 'protocol.help.agentDesc': 'エージェントで利用可能な情報を調べ、元の情報源で内容を確認してください。', 'protocol.help.history': '履歴とレポートを確認する', 'protocol.help.historyDesc': 'ブラウザーに記録されたハッシュとイベントを確認できます。アプリ外の操作や機能提供前の操作は記録されない場合があります。', 'protocol.help.security': 'セキュリティを最優先に', 'protocol.help.securityDesc': 'シードフレーズや秘密鍵を共有しないでください。取引を承認する前に内容を十分確認してください。'
};

const ko: Dict = {
  'protocol.history.title': '기록', 'protocol.history.subtitle': '이 브라우저에 기록된 트랜잭션 해시입니다.', 'protocol.history.count': '기록된 해시', 'protocol.history.found': '해시 {count}개를 찾았습니다', 'protocol.history.empty': '아직 기록된 해시가 없습니다. 트랜잭션이 확인되면 이 기기에 표시될 수 있습니다.', 'protocol.history.copy': '해시 복사', 'protocol.history.copied': '해시를 복사했습니다',
  'protocol.reports.title': '보고서', 'protocol.reports.subtitle': '개인 감사를 위해 내보낼 수 있는 앱 활동의 로컬 기록입니다.', 'protocol.reports.actions': '기록된 작업', 'protocol.reports.hashes': '트랜잭션 해시', 'protocol.reports.agent': 'NV Agent / NV News', 'protocol.reports.markets': 'Global Markets', 'protocol.reports.activity': '활동 기록', 'protocol.reports.description': '이 기기에 기록된 탐색, 지갑 활동, 확인된 Swap 및 Bridge, 에이전트 작업과 시장 조회가 포함됩니다.', 'protocol.reports.export': 'JSON 내보내기', 'protocol.reports.clear': '삭제', 'protocol.reports.filter': '기록 필터', 'protocol.reports.all': '모든 카테고리', 'protocol.reports.wallet': '지갑', 'protocol.reports.swap': 'Swap', 'protocol.reports.bridge': 'Bridge', 'protocol.reports.nvAgent': 'NV Agent', 'protocol.reports.nvNews': 'NV News', 'protocol.reports.globalMarkets': 'Global Markets', 'protocol.reports.navigation': '탐색', 'protocol.reports.system': '시스템', 'protocol.reports.noRecords': '이 필터에 해당하는 기록이 없습니다.', 'protocol.reports.exported': '보고서를 내보냈습니다', 'protocol.reports.confirmClear': '이 브라우저에 저장된 활동 기록을 삭제하시겠습니까? 이 작업은 취소할 수 없습니다.', 'protocol.reports.privacy': '개인정보 보호: 기록은 이 브라우저의 로컬 저장소에 보관됩니다. 서버로 자동 전송되거나 기기 간 동기화되지 않습니다.',
  'protocol.settings.title': '설정', 'protocol.settings.subtitle': '사용 환경을 맞춤 설정하세요. 환경설정은 이 브라우저에 저장됩니다.', 'protocol.settings.preferences': '인터페이스 환경설정', 'protocol.settings.compact': '컴팩트 인터페이스', 'protocol.settings.compactDesc': '요소 사이의 간격을 줄여 화면을 효율적으로 사용합니다.', 'protocol.settings.motion': '애니메이션 줄이기', 'protocol.settings.motionDesc': '인터페이스의 움직임과 애니메이션 효과를 줄입니다.', 'protocol.settings.security': '보안 알림 표시', 'protocol.settings.securityDesc': '민감한 작업 전에 중요한 알림을 표시합니다.', 'protocol.settings.securityNotice': '시드 문구나 개인 키를 절대 공유하지 마세요. 지갑에서 승인하기 전에 트랜잭션 세부 정보를 확인하세요.', 'protocol.settings.goat': '특별 모드를 준비하고 있습니다.', 'protocol.settings.comingSoon': '출시 예정', 'protocol.settings.safe': '안전한 설정', 'protocol.settings.safeDesc': '이 옵션은 시각적 경험만 변경합니다. 네트워크, 권한 또는 트랜잭션 규칙은 변경하지 않습니다.',
  'protocol.help.title': '도움말', 'protocol.help.subtitle': 'NV Protocol 시작을 위한 간단한 안내입니다.', 'protocol.help.tutorial': '빠른 안내', 'protocol.help.contact': '문의하기', 'protocol.help.contactDesc': '질문, 문제 또는 제안이 있으면 알려주세요.', 'protocol.help.dashboard': 'Dashboard 살펴보기', 'protocol.help.dashboardDesc': '시장 지표, 자산, TVL 및 이용 가능한 정보를 확인하세요.', 'protocol.help.wallet': '지갑 연결하기', 'protocol.help.walletDesc': 'Wallet을 열고 호환되는 지갑을 연결하세요. 네트워크, 주소 및 표시된 정보를 확인하세요.', 'protocol.help.swapBridge': 'Swap과 Bridge를 신중하게 사용하세요', 'protocol.help.swapBridgeDesc': '자산, 금액 및 대상 네트워크를 확인하세요. 실제 트랜잭션은 지갑 승인이 필요하며, 사용 가능 여부는 지원되는 네트워크와 자산에 따라 다릅니다.', 'protocol.help.agent': 'NV Agent 및 NV News 확인하기', 'protocol.help.agentDesc': '에이전트로 이용 가능한 정보를 살펴보고 원본 출처를 통해 내용을 확인하세요.', 'protocol.help.history': '기록 및 보고서 확인하기', 'protocol.help.historyDesc': '브라우저에 기록된 해시와 이벤트를 확인하세요. 앱 외부에서 수행했거나 기능 제공 전의 작업은 로컬 기록에 포함되지 않을 수 있습니다.', 'protocol.help.security': '보안을 최우선으로', 'protocol.help.securityDesc': '시드 문구나 개인 키를 공유하지 마세요. 트랜잭션을 승인하기 전에 모든 세부 정보를 확인하세요.'
};

const hi: Dict = {
  'protocol.history.title': 'इतिहास', 'protocol.history.subtitle': 'इस ब्राउज़र में दर्ज किए गए लेन-देन हैश।', 'protocol.history.count': 'दर्ज किए गए हैश', 'protocol.history.found': '{count} हैश मिले', 'protocol.history.empty': 'अभी तक कोई हैश दर्ज नहीं हुआ है। लेन-देन की पुष्टि होने के बाद NV Protocol इसे इस डिवाइस पर दिखा सकता है।', 'protocol.history.copy': 'हैश कॉपी करें', 'protocol.history.copied': 'हैश कॉपी हो गया',
  'protocol.reports.title': 'रिपोर्ट', 'protocol.reports.subtitle': 'व्यक्तिगत ऑडिट के लिए निर्यात योग्य ऐप गतिविधियों का स्थानीय रिकॉर्ड।', 'protocol.reports.actions': 'दर्ज की गई कार्रवाइयाँ', 'protocol.reports.hashes': 'लेन-देन हैश', 'protocol.reports.agent': 'NV Agent / NV News', 'protocol.reports.markets': 'Global Markets', 'protocol.reports.activity': 'गतिविधि लॉग', 'protocol.reports.description': 'इस डिवाइस पर दर्ज नेविगेशन, वॉलेट गतिविधि, पुष्ट Swap और Bridge, एजेंट कार्रवाइयाँ और बाज़ार खोज शामिल हैं।', 'protocol.reports.export': 'JSON निर्यात करें', 'protocol.reports.clear': 'साफ़ करें', 'protocol.reports.filter': 'रिकॉर्ड फ़िल्टर करें', 'protocol.reports.all': 'सभी श्रेणियाँ', 'protocol.reports.wallet': 'वॉलेट', 'protocol.reports.swap': 'Swap', 'protocol.reports.bridge': 'Bridge', 'protocol.reports.nvAgent': 'NV Agent', 'protocol.reports.nvNews': 'NV News', 'protocol.reports.globalMarkets': 'Global Markets', 'protocol.reports.navigation': 'नेविगेशन', 'protocol.reports.system': 'सिस्टम', 'protocol.reports.noRecords': 'इस फ़िल्टर के लिए कोई रिकॉर्ड नहीं है।', 'protocol.reports.exported': 'रिपोर्ट निर्यात की गई', 'protocol.reports.confirmClear': 'क्या आप इस ब्राउज़र में सहेजा गया गतिविधि इतिहास मिटाना चाहते हैं? यह कार्रवाई वापस नहीं की जा सकती।', 'protocol.reports.privacy': 'गोपनीयता: रिकॉर्ड इस ब्राउज़र के स्थानीय संग्रहण में रहते हैं। वे अपने आप सर्वर पर नहीं भेजे जाते और न ही डिवाइसों के बीच सिंक होते हैं।',
  'protocol.settings.title': 'सेटिंग्स', 'protocol.settings.subtitle': 'अपने अनुभव को अनुकूलित करें। प्राथमिकताएँ इस ब्राउज़र में सहेजी जाती हैं।', 'protocol.settings.preferences': 'इंटरफ़ेस प्राथमिकताएँ', 'protocol.settings.compact': 'कॉम्पैक्ट इंटरफ़ेस', 'protocol.settings.compactDesc': 'स्क्रीन का बेहतर उपयोग करने के लिए तत्वों के बीच की जगह कम करता है।', 'protocol.settings.motion': 'एनिमेशन कम करें', 'protocol.settings.motionDesc': 'इंटरफ़ेस की गति और एनिमेटेड प्रभाव कम करता है।', 'protocol.settings.security': 'सुरक्षा रिमाइंडर दिखाएँ', 'protocol.settings.securityDesc': 'संवेदनशील कार्रवाइयों से पहले महत्वपूर्ण रिमाइंडर दिखाता है।', 'protocol.settings.securityNotice': 'अपना सीड वाक्यांश या निजी कुंजी कभी साझा न करें। वॉलेट में स्वीकृति देने से पहले लेन-देन का विवरण जाँचें।', 'protocol.settings.goat': 'एक विशेष मोड तैयार किया जा रहा है।', 'protocol.settings.comingSoon': 'जल्द आ रहा है', 'protocol.settings.safe': 'सुरक्षित कॉन्फ़िगरेशन', 'protocol.settings.safeDesc': 'ये विकल्प केवल दृश्य अनुभव बदलते हैं। ये नेटवर्क, अनुमतियाँ या लेन-देन नियम नहीं बदलते।',
  'protocol.help.title': 'सहायता', 'protocol.help.subtitle': 'NV Protocol शुरू करने के लिए एक संक्षिप्त मार्गदर्शिका।', 'protocol.help.tutorial': 'त्वरित मार्गदर्शिका', 'protocol.help.contact': 'हमसे संपर्क करें', 'protocol.help.contactDesc': 'प्रश्न, समस्याएँ या सुझाव।', 'protocol.help.dashboard': 'Dashboard जानें', 'protocol.help.dashboardDesc': 'बाज़ार संकेतक, परिसंपत्तियाँ, TVL और उपलब्ध जानकारी देखें।', 'protocol.help.wallet': 'अपना वॉलेट कनेक्ट करें', 'protocol.help.walletDesc': 'Wallet खोलें और संगत वॉलेट कनेक्ट करें। नेटवर्क, पता और दिखाई गई जानकारी जाँचें।', 'protocol.help.swapBridge': 'Swap और Bridge का सावधानी से उपयोग करें', 'protocol.help.swapBridgeDesc': 'परिसंपत्ति, राशि और गंतव्य नेटवर्क जाँचें। वास्तविक लेन-देन के लिए वॉलेट में स्वीकृति आवश्यक है; उपलब्धता समर्थित नेटवर्क और परिसंपत्तियों पर निर्भर करती है।', 'protocol.help.agent': 'NV Agent और NV News देखें', 'protocol.help.agentDesc': 'उपलब्ध जानकारी जानने के लिए एजेंट का उपयोग करें और संदर्भ की पुष्टि के लिए मूल स्रोत देखें।', 'protocol.help.history': 'इतिहास और रिपोर्ट देखें', 'protocol.help.historyDesc': 'ब्राउज़र में दर्ज हैश और घटनाएँ देखें। स्थानीय रिकॉर्ड में ऐप के बाहर या सुविधा उपलब्ध होने से पहले की गतिविधियाँ शामिल नहीं हो सकतीं।', 'protocol.help.security': 'सुरक्षा सबसे पहले', 'protocol.help.securityDesc': 'अपना सीड वाक्यांश या निजी कुंजी साझा न करें। किसी भी लेन-देन को मंज़ूरी देने से पहले सभी विवरण ध्यान से जाँचें।'
};

const ar: Dict = {
  'protocol.history.title': 'السجل', 'protocol.history.subtitle': 'تجزئات المعاملات المسجلة في هذا المتصفح.', 'protocol.history.count': 'التجزئات المسجلة', 'protocol.history.found': 'تم العثور على {count} تجزئة', 'protocol.history.empty': 'لم يتم تسجيل أي تجزئات بعد. بعد تأكيد المعاملة، قد يعرضها NV Protocol هنا على هذا الجهاز.', 'protocol.history.copy': 'نسخ التجزئة', 'protocol.history.copied': 'تم نسخ التجزئة',
  'protocol.reports.title': 'التقارير', 'protocol.reports.subtitle': 'سجل محلي لنشاط التطبيق، مع إمكانية التصدير للمراجعة الشخصية.', 'protocol.reports.actions': 'الإجراءات المسجلة', 'protocol.reports.hashes': 'تجزئات المعاملات', 'protocol.reports.agent': 'NV Agent / NV News', 'protocol.reports.markets': 'Global Markets', 'protocol.reports.activity': 'سجل النشاط', 'protocol.reports.description': 'يتضمن التنقل ونشاط المحفظة وعمليات Swap وBridge المؤكدة وإجراءات الوكيل واستعلامات السوق المسجلة على هذا الجهاز.', 'protocol.reports.export': 'تصدير JSON', 'protocol.reports.clear': 'مسح', 'protocol.reports.filter': 'تصفية السجلات', 'protocol.reports.all': 'كل الفئات', 'protocol.reports.wallet': 'المحفظة', 'protocol.reports.swap': 'Swap', 'protocol.reports.bridge': 'Bridge', 'protocol.reports.nvAgent': 'NV Agent', 'protocol.reports.nvNews': 'NV News', 'protocol.reports.globalMarkets': 'Global Markets', 'protocol.reports.navigation': 'التنقل', 'protocol.reports.system': 'النظام', 'protocol.reports.noRecords': 'لا توجد سجلات لهذا الفلتر.', 'protocol.reports.exported': 'تم تصدير التقرير', 'protocol.reports.confirmClear': 'هل تريد حذف سجل النشاط المحفوظ في هذا المتصفح؟ لا يمكن التراجع عن هذا الإجراء.', 'protocol.reports.privacy': 'الخصوصية: تبقى السجلات في التخزين المحلي لهذا المتصفح. ولا تُرسل تلقائيًا إلى خادم أو تتم مزامنتها بين الأجهزة.',
  'protocol.settings.title': 'الإعدادات', 'protocol.settings.subtitle': 'خصص تجربتك. تُحفظ التفضيلات في هذا المتصفح.', 'protocol.settings.preferences': 'تفضيلات الواجهة', 'protocol.settings.compact': 'واجهة مدمجة', 'protocol.settings.compactDesc': 'تقلل المسافات بين العناصر للاستفادة بشكل أفضل من الشاشة.', 'protocol.settings.motion': 'تقليل الحركة', 'protocol.settings.motionDesc': 'تقلل حركة الواجهة والتأثيرات المتحركة.', 'protocol.settings.security': 'إظهار تذكيرات الأمان', 'protocol.settings.securityDesc': 'تعرض تذكيرات مهمة قبل العمليات الحساسة.', 'protocol.settings.securityNotice': 'لا تشارك عبارة الاسترداد أو المفتاح الخاص مطلقًا. تحقق من تفاصيل المعاملة قبل الموافقة عليها في المحفظة.', 'protocol.settings.goat': 'يجري إعداد وضع خاص.', 'protocol.settings.comingSoon': 'قريبًا', 'protocol.settings.safe': 'إعداد آمن', 'protocol.settings.safeDesc': 'تغيّر هذه الخيارات المظهر فقط، ولا تعدّل الشبكات أو الأذونات أو قواعد المعاملات.',
  'protocol.help.title': 'المساعدة', 'protocol.help.subtitle': 'دليل سريع لبدء استخدام NV Protocol.', 'protocol.help.tutorial': 'دليل سريع', 'protocol.help.contact': 'اتصل بنا', 'protocol.help.contactDesc': 'أسئلة أو مشكلات أو اقتراحات.', 'protocol.help.dashboard': 'تعرّف على Dashboard', 'protocol.help.dashboardDesc': 'تابع مؤشرات السوق والأصول وTVL والمعلومات المتاحة.', 'protocol.help.wallet': 'اربط محفظتك', 'protocol.help.walletDesc': 'افتح Wallet واربط محفظة متوافقة. تحقق من الشبكة والعنوان والمعلومات المعروضة.', 'protocol.help.swapBridge': 'استخدم Swap وBridge بحذر', 'protocol.help.swapBridgeDesc': 'تحقق من الأصل والمبلغ وشبكة الوجهة. تتطلب المعاملات الفعلية موافقة المحفظة؛ ويعتمد التوفر على الشبكات والأصول المدعومة.', 'protocol.help.agent': 'استكشف NV Agent وNV News', 'protocol.help.agentDesc': 'استخدم الوكيل لاستكشاف المعلومات المتاحة وراجع المصادر الأصلية للتحقق من السياق.', 'protocol.help.history': 'راجع السجل والتقارير', 'protocol.help.historyDesc': 'اطّلع على التجزئات والأحداث التي سجلها المتصفح. قد لا تشمل السجلات المحلية الإجراءات التي تمت خارج التطبيق أو قبل توفر الميزة.', 'protocol.help.security': 'الأمان أولًا', 'protocol.help.securityDesc': 'لا تشارك عبارة الاسترداد أو المفتاح الخاص. راجع جميع التفاصيل بعناية قبل الموافقة على أي معاملة.'
};

export const protocolModuleDicts: Record<Locale, Dict> = {
  'pt-BR': ptBR,
  en,
  es,
  fr,
  zh,
  ja,
  ko,
  hi,
  ar
};
