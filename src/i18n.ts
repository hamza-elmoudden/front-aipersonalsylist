import { useSyncExternalStore } from 'react'

// UI text in English, Arabic and French. The English text is the key; `{0}`, `{1}`… are
// filled in by `t`. The backend translates its own messages from `Accept-Language`.
export const LANGUAGES = { en: 'English', fr: 'Français', ar: 'العربية' } as const
export type Language = keyof typeof LANGUAGES

const STORAGE_KEY = 'stylist.language'
const isLanguage = (v: string | null | undefined): v is Language => !!v && v in LANGUAGES

/** The saved choice, else the browser's first supported language, else English. */
function initialLanguage(): Language {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (isLanguage(saved)) return saved
  return navigator.languages.map((l) => l.split('-')[0]).find(isLanguage) ?? 'en'
}

let current = initialLanguage()
const listeners = new Set<() => void>()

function apply() {
  document.documentElement.lang = current
  document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr'
}
apply()

export const getLanguage = () => current

export function setLanguage(lang: Language) {
  current = lang
  localStorage.setItem(STORAGE_KEY, lang)
  apply()
  listeners.forEach((fn) => fn())
}

export const useLanguage = () =>
  useSyncExternalStore((fn) => {
    listeners.add(fn)
    return () => listeners.delete(fn)
  }, getLanguage)

// [French, Arabic]
const TEXT = {
  // navigation and common
  'Wardrobe': ['Garde-robe', 'الخزانة'],
  'Outfits': ['Tenues', 'الإطلالات'],
  'Profile': ['Profil', 'الملف الشخصي'],
  'Plan': ['Offre', 'الاشتراك'],
  'Log out': ['Se déconnecter', 'تسجيل الخروج'],
  'Language': ['Langue', 'اللغة'],
  'Loading…': ['Chargement…', 'جارٍ التحميل…'],
  'Saving…': ['Enregistrement…', 'جارٍ الحفظ…'],
  'Analyzing…': ['Analyse en cours…', 'جارٍ التحليل…'],
  'Uploading…': ['Envoi en cours…', 'جارٍ الرفع…'],
  'Previous': ['Précédent', 'السابق'],
  'Next': ['Suivant', 'التالي'],
  'Page {0} of {1}': ['Page {0} sur {1}', 'الصفحة {0} من {1}'],
  'All': ['Tous', 'الكل'],
  'Any': ['Indifférent', 'أي نمط'],
  'Unknown': ['Inconnu', 'غير معروف'],
  'Choose': ['Choisir', 'اختر'],
  'Favorites': ['Favoris', 'المفضلة'],
  'Archived': ['Archivé', 'مؤرشف'],
  'Delete': ['Supprimer', 'حذف'],
  'Archive': ['Archiver', 'أرشفة'],
  '★ Unfavorite': ['★ Retirer des favoris', '★ إزالة من المفضلة'],
  '☆ Favorite': ['☆ Ajouter aux favoris', '☆ إضافة إلى المفضلة'],
  'Cannot reach the server': ['Impossible de joindre le serveur', 'تعذر الاتصال بالخادم'],
  'Request failed ({0}). Is the backend running?': ['La requête a échoué ({0}). Le serveur est-il démarré ?', 'فشل الطلب ({0}). هل الخادم يعمل؟'],

  // sign in
  'Log in': ['Se connecter', 'تسجيل الدخول'],
  'Sign up': ['S’inscrire', 'إنشاء حساب'],
  'Create your account': ['Créez votre compte', 'أنشئ حسابك'],
  'Email': ['E-mail', 'البريد الإلكتروني'],
  'Password': ['Mot de passe', 'كلمة المرور'],
  'Gender': ['Genre', 'الجنس'],
  'No account?': ['Pas de compte ?', 'ليس لديك حساب؟'],
  'Already registered?': ['Déjà inscrit ?', 'لديك حساب بالفعل؟'],

  // wardrobe
  'Refresh outdated analyses': ['Actualiser les analyses périmées', 'تحديث التحليلات القديمة'],
  'Re-analyzed {0} of {1} (failed {2}, skipped {3})': ['Analyses refaites : {0} sur {1} (échecs : {2}, ignorées : {3})', 'أُعيد تحليل {0} من {1} (فشل {2}، تم تخطي {3})'],
  'No outdated analyses to refresh': ['Aucune analyse périmée à actualiser', 'لا توجد تحليلات قديمة لتحديثها'],
  'Add item': ['Ajouter un article', 'إضافة قطعة'],
  'Search': ['Rechercher', 'بحث'],
  'Color': ['Couleur', 'اللون'],
  'blue, warm, #1a1a2e': ['blue, warm, #1a1a2e', 'blue, warm, #1a1a2e'],
  'Category': ['Catégorie', 'الفئة'],
  'Season': ['Saison', 'الموسم'],
  'No items here yet.': ['Aucun article pour le moment.', 'لا توجد قطع بعد.'],

  // add item
  'Quick add (AI)': ['Ajout rapide (IA)', 'إضافة سريعة (ذكاء اصطناعي)'],
  'Analyze, then save': ['Analyser puis enregistrer', 'حلّل ثم احفظ'],
  'Enter details myself': ['Saisir les détails moi-même', 'أدخل التفاصيل بنفسي'],
  '…or an https image URL': ['…ou l’URL https d’une image', '…أو رابط صورة https'],
  'Analyze photo': ['Analyser la photo', 'تحليل الصورة'],
  'Add to wardrobe': ['Ajouter à la garde-robe', 'إضافة إلى الخزانة'],
  'Analyzing, this can take a few seconds…': ['Analyse en cours, cela peut prendre quelques secondes…', 'جارٍ التحليل، قد يستغرق ذلك بضع ثوانٍ…'],
  'Use a JPEG, PNG or WebP image': ['Utilisez une image JPEG, PNG ou WebP', 'استخدم صورة JPEG أو PNG أو WebP'],
  'The image must be 10 MB or smaller': ['L’image ne doit pas dépasser 10 Mo', 'يجب ألا يتجاوز حجم الصورة 10 ميغابايت'],
  'Selected': ['Image choisie', 'الصورة المختارة'],
  'Drop a photo here, or click to choose': ['Déposez une photo ici ou cliquez pour la choisir', 'أفلت صورة هنا أو انقر للاختيار'],
  'JPEG, PNG or WebP, up to 10 MB': ['JPEG, PNG ou WebP, 10 Mo maximum', 'JPEG أو PNG أو WebP، حتى 10 ميغابايت'],

  // item fields, details and analysis
  'Type': ['Type', 'النوع'],
  'Type (e.g. oxford shirt)': ['Type (ex. chemise oxford)', 'النوع (مثل: قميص أكسفورد)'],
  'Main color': ['Couleur principale', 'اللون الأساسي'],
  'Color name': ['Nom de la couleur', 'اسم اللون'],
  'Pattern': ['Motif', 'النقشة'],
  'Formality': ['Niveau de formalité', 'درجة الرسمية'],
  'Material': ['Matière', 'الخامة'],
  'Brand': ['Marque', 'العلامة التجارية'],
  'Color correction (name or #hex)': ['Correction de couleur (nom ou #hex)', 'تصحيح اللون (الاسم أو ‎#hex)'],
  'Styles': ['Styles', 'الأنماط'],
  'Seasons': ['Saisons', 'المواسم'],
  'Notes': ['Notes', 'ملاحظات'],
  'Occasions': ['Occasions', 'المناسبات'],
  'Confidence': ['Fiabilité', 'نسبة الثقة'],
  'Dominant {0}': ['Dominante {0}', 'اللون الغالب {0}'],
  'Outdated analysis': ['Analyse périmée', 'تحليل قديم'],
  'Back to wardrobe': ['Retour à la garde-robe', 'العودة إلى الخزانة'],
  'Times worn: {0}': ['Nombre de fois porté : {0}', 'عدد مرات الارتداء: {0}'],
  'last on {0}': ['dernière fois le {0}', 'آخرها في {0}'],
  'Wore it today': ['Porté aujourd’hui', 'ارتديتها اليوم'],
  'Marked as worn': ['Marqué comme porté', 'تم تسجيل الارتداء'],
  'Saved': ['Enregistré', 'تم الحفظ'],
  'Restore': ['Restaurer', 'استعادة'],
  'Restored': ['Restauré', 'تمت الاستعادة'],
  'Regenerate outfits': ['Régénérer les tenues', 'إعادة توليد الإطلالات'],
  'New outfits: {0} (replaced: {1}). See Outfits.': ['Nouvelles tenues : {0} (remplacées : {1}). Voir Tenues.', 'إطلالات جديدة: {0} (تم استبدال: {1}). راجع الإطلالات.'],
  'No outfits possible yet. Add more items.': ['Aucune tenue possible pour le moment. Ajoutez des articles.', 'لا يمكن تكوين إطلالات بعد. أضف قطعاً أخرى.'],
  'Archive this item?': ['Archiver cet article ?', 'هل تريد أرشفة هذه القطعة؟'],
  'AI analysis': ['Analyse IA', 'تحليل الذكاء الاصطناعي'],
  'No analysis for this item.': ['Aucune analyse pour cet article.', 'لا يوجد تحليل لهذه القطعة.'],
  'Analysis updated': ['Analyse mise à jour', 'تم تحديث التحليل'],
  'Analyze again': ['Analyser à nouveau', 'أعد التحليل'],
  'Analyze with AI': ['Analyser avec l’IA', 'حلّل بالذكاء الاصطناعي'],
  'Details': ['Détails', 'التفاصيل'],
  'Save changes': ['Enregistrer les modifications', 'حفظ التغييرات'],

  // outfits
  'Generate outfits': ['Générer des tenues', 'توليد إطلالات'],
  'All outfits': ['Toutes les tenues', 'كل الإطلالات'],
  'Occasion': ['Occasion', 'المناسبة'],
  'Current season': ['Saison actuelle', 'الموسم الحالي'],
  'Style': ['Style', 'النمط'],
  'How many': ['Nombre', 'العدد'],
  'Request (optional)': ['Demande (facultatif)', 'طلب خاص (اختياري)'],
  'Click an item once to include it (up to 5), twice to leave it out.': ['Cliquez une fois sur un article pour l’inclure (5 au maximum), deux fois pour l’écarter.', 'انقر على القطعة مرة لإدراجها (5 كحد أقصى)، ومرتين لاستبعادها.'],
  'Include': ['Inclure', 'إدراج'],
  'Leave out': ['Écarter', 'استبعاد'],
  'Generate': ['Générer', 'توليد'],
  'Complete your profile': ['Complétez votre profil', 'أكمل ملفك الشخصي'],
  'Source': ['Origine', 'المصدر'],
  'No outfits yet.': ['Aucune tenue pour le moment.', 'لا توجد إطلالات بعد.'],
  'Grade {0}': ['Note {0}', 'التقييم {0}'],
  '{0} match': ['Compatibilité {0}', 'التوافق {0}'],
  'rated {0}/5': ['notée {0}/5', 'تقييمك {0}/5'],
  'Back to outfits': ['Retour aux tenues', 'العودة إلى الإطلالات'],
  'Color {0}': ['Couleurs {0}', 'الألوان {0}'],
  'Style {0}': ['Style {0}', 'النمط {0}'],
  '{0} harmony': ['Harmonie : {0}', 'تناسق الألوان: {0}'],
  'Your rating': ['Votre note', 'تقييمك'],
  'Rate {0}': ['Noter {0}', 'قيّم بـ {0}'],
  'Archive this outfit?': ['Archiver cette tenue ?', 'هل تريد أرشفة هذه الإطلالة؟'],

  // profile
  'Face photo': ['Photo du visage', 'صورة الوجه'],
  'Body photo': ['Photo du corps', 'صورة الجسم'],
  'Delete your face photo?': ['Supprimer la photo de votre visage ?', 'هل تريد حذف صورة وجهك؟'],
  'Delete your body photo?': ['Supprimer la photo de votre corps ?', 'هل تريد حذف صورة جسمك؟'],
  'Replace': ['Remplacer', 'استبدال'],
  'Upload': ['Envoyer', 'رفع'],
  'Photo saved': ['Photo enregistrée', 'تم حفظ الصورة'],
  'Photo deleted': ['Photo supprimée', 'تم حذف الصورة'],
  'Photo analysis': ['Analyse des photos', 'تحليل الصور'],
  'AI reads your photos and fills in face shape, skin tone, body shape and shoulders.': ['L’IA analyse vos photos et renseigne la forme du visage, la carnation, la morphologie et les épaules.', 'يقرأ الذكاء الاصطناعي صورك ويملأ شكل الوجه ولون البشرة وشكل الجسم والكتفين.'],
  'Analyze my photos': ['Analyser mes photos', 'حلّل صوري'],
  'Profile updated from your photos': ['Profil mis à jour à partir de vos photos', 'تم تحديث ملفك من صورك'],
  'Undertone: {0}': ['Sous-ton : {0}', 'النغمة الأساسية للبشرة: {0}'],
  'Recommended': ['Recommandées', 'ألوان موصى بها'],
  'Avoid': ['À éviter', 'ألوان يُنصح بتجنبها'],
  'Height, face shape, skin tone and body shape are required to generate outfits.': ['La taille, la forme du visage, la carnation et la morphologie sont nécessaires pour générer des tenues.', 'الطول وشكل الوجه ولون البشرة وشكل الجسم مطلوبة لتوليد الإطلالات.'],
  'Height (cm)': ['Taille (cm)', 'الطول (سم)'],
  'Weight (kg)': ['Poids (kg)', 'الوزن (كغ)'],
  'Age': ['Âge', 'العمر'],
  'Face shape': ['Forme du visage', 'شكل الوجه'],
  'Skin tone': ['Carnation', 'لون البشرة'],
  'Body shape': ['Morphologie', 'شكل الجسم'],
  'Shoulders': ['Épaules', 'الكتفان'],
  'Top size': ['Taille haut', 'مقاس القطعة العلوية'],
  'Bottom size': ['Taille bas', 'مقاس القطعة السفلية'],
  'Dress size': ['Taille robe', 'مقاس الفستان'],
  'Shoe size': ['Pointure', 'مقاس الحذاء'],
  'Default occasion': ['Occasion par défaut', 'المناسبة الافتراضية'],
  'Favorite colors (#hex, comma separated)': ['Couleurs préférées (#hex, séparées par des virgules)', 'الألوان المفضلة (‎#hex، مفصولة بفواصل)'],
  'Disliked colors (#hex, comma separated)': ['Couleurs non aimées (#hex, séparées par des virgules)', 'الألوان غير المحببة (‎#hex، مفصولة بفواصل)'],
  'Preferred styles': ['Styles préférés', 'الأنماط المفضلة'],
  'Save profile': ['Enregistrer le profil', 'حفظ الملف'],
  'Profile saved': ['Profil enregistré', 'تم حفظ الملف'],

  // subscription
  'Subscription': ['Abonnement', 'الاشتراك'],
  'Status: {0}': ['Statut : {0}', 'الحالة: {0}'],
  '{0}: {1} of {2}': ['{0} : {1} sur {2}', '{0}: {1} من {2}'],
  'Wardrobe items': ['Articles de la garde-robe', 'قطع الخزانة'],
  'Outfit requests today': ['Demandes de tenues aujourd’hui', 'طلبات الإطلالات اليوم'],
  'AI chats today': ['Discussions IA aujourd’hui', 'محادثات الذكاء الاصطناعي اليوم'],
  'Automatic outfits per new item: {0}': ['Tenues automatiques par nouvel article : {0}', 'الإطلالات التلقائية لكل قطعة جديدة: {0}'],
  'Advanced analysis': ['Analyse avancée', 'تحليل متقدم'],
  'Current: {0}': ['Actuelle : {0}', 'الحالي: {0}'],
  'Switch to {0}': ['Passer à {0}', 'التبديل إلى {0}'],
  'Plan changed': ['Offre modifiée', 'تم تغيير الاشتراك'],

  // backend enum values, as `label` writes them
  'Male': ['Homme', 'ذكر'],
  'Female': ['Femme', 'أنثى'],
  'Top': ['Haut', 'قطعة علوية'],
  'Bottom': ['Bas', 'قطعة سفلية'],
  'Outerwear': ['Veste ou manteau', 'ملابس خارجية'],
  'Shoes': ['Chaussures', 'أحذية'],
  'Dress': ['Robe', 'فستان'],
  'Accessory': ['Accessoire', 'إكسسوار'],
  'Bag': ['Sac', 'حقيبة'],
  'Other': ['Autre', 'أخرى'],
  'Solid': ['Uni', 'سادة'],
  'Striped': ['Rayé', 'مخطط'],
  'Plaid': ['Écossais', 'كاروهات'],
  'Checked': ['À carreaux', 'مربعات'],
  'Floral': ['Fleuri', 'مزهر'],
  'Dotted': ['À pois', 'منقط'],
  'Graphic': ['Imprimé graphique', 'رسومات'],
  'Camo': ['Camouflage', 'مموه'],
  'Abstract': ['Abstrait', 'تجريدي'],
  'Geometric': ['Géométrique', 'هندسي'],
  'Casual': ['Décontracté', 'كاجوال'],
  'Formal': ['Habillé', 'رسمي'],
  'Business casual': ['Business casual', 'كاجوال عملي'],
  'Streetwear': ['Streetwear', 'ستريت وير'],
  'Sport': ['Sport', 'رياضي'],
  'Classic': ['Classique', 'كلاسيكي'],
  'Minimalist': ['Minimaliste', 'بسيط'],
  'Elegant': ['Élégant', 'أنيق'],
  'Bohemian': ['Bohème', 'بوهيمي'],
  'Traditional': ['Traditionnel', 'تقليدي'],
  'Spring': ['Printemps', 'الربيع'],
  'Summer': ['Été', 'الصيف'],
  'Autumn': ['Automne', 'الخريف'],
  'Winter': ['Hiver', 'الشتاء'],
  'All season': ['Toutes saisons', 'كل المواسم'],
  'Very casual': ['Très décontracté', 'غير رسمي جداً'],
  'Smart casual': ['Smart casual', 'أنيق غير رسمي'],
  'Black tie': ['Tenue de soirée', 'رسمي للسهرات'],
  'Daily': ['Quotidien', 'يومي'],
  'Work': ['Travail', 'العمل'],
  'Date': ['Rendez-vous', 'موعد'],
  'Party': ['Fête', 'حفلة'],
  'Wedding': ['Mariage', 'زفاف'],
  'Travel': ['Voyage', 'السفر'],
  'Gym': ['Salle de sport', 'النادي الرياضي'],
  'Interview': ['Entretien', 'مقابلة عمل'],
  'Meeting': ['Réunion', 'اجتماع'],
  'Casual outing': ['Sortie décontractée', 'خروجة عادية'],
  'Religious': ['Occasion religieuse', 'مناسبة دينية'],
  'Auto': ['Automatique', 'تلقائي'],
  'On demand': ['Sur demande', 'حسب الطلب'],
  'Ai daily': ['IA du jour', 'اقتراح يومي ذكي'],
  'Ai advisor': ['Conseiller IA', 'المستشار الذكي'],
  'Rectangle': ['Rectangle', 'مستطيل'],
  'Triangle': ['Triangle', 'مثلث'],
  'Inverted triangle': ['Triangle inversé', 'مثلث مقلوب'],
  'Hourglass': ['Sablier', 'الساعة الرملية'],
  'Oval': ['Ovale', 'بيضاوي'],
  'Trapezoid': ['Trapèze', 'شبه منحرف'],
  'Athletic': ['Athlétique', 'رياضي'],
  'Narrow': ['Étroites', 'ضيق'],
  'Medium': ['Moyen', 'متوسط'],
  'Broad': ['Larges', 'عريض'],
  'Round': ['Rond', 'دائري'],
  'Square': ['Carré', 'مربع'],
  'Heart': ['Cœur', 'قلب'],
  'Oblong': ['Allongé', 'مستطيل طويل'],
  'Diamond': ['Losange', 'ماسي'],
  'Very light': ['Très claire', 'فاتح جداً'],
  'Light': ['Claire', 'فاتح'],
  'Medium light': ['Moyennement claire', 'متوسط فاتح'],
  'Medium dark': ['Moyennement foncée', 'متوسط داكن'],
  'Dark': ['Foncée', 'داكن'],
  'Very dark': ['Très foncée', 'داكن جداً'],
  'Warm': ['Chaud', 'دافئ'],
  'Cool': ['Froid', 'بارد'],
  'Neutral': ['Neutre', 'محايد'],
  'Neutral-accent': ['Neutre avec touche de couleur', 'محايد مع لمسة لون'],
  'Monochromatic': ['Monochrome', 'أحادي اللون'],
  'Analogous': ['Analogue', 'ألوان متجاورة'],
  'Complementary': ['Complémentaire', 'ألوان متكاملة'],
  'Triadic': ['Triadique', 'ثلاثي الألوان'],
  'Mixed': ['Mixte', 'متنوع'],
  'Free': ['Gratuite', 'المجاني'],
  'Premium monthly': ['Premium mensuelle', 'المميز الشهري'],
  'Premium yearly': ['Premium annuelle', 'المميز السنوي'],
  'Active': ['Actif', 'نشط'],
  'Canceled': ['Annulé', 'ملغى'],
  'Cancelled': ['Annulé', 'ملغى'],
  'Expired': ['Expiré', 'منتهي'],
  'Trial': ['Essai', 'تجريبي'],
  'Past due': ['Paiement en retard', 'متأخر الدفع'],
} satisfies Record<string, [string, string]>

export type TextKey = keyof typeof TEXT

export const hasText = (key: string): key is TextKey => Object.hasOwn(TEXT, key)

export function t(key: TextKey, ...args: (string | number)[]): string {
  const text = current === 'en' ? key : TEXT[key][current === 'fr' ? 0 : 1]
  return text.replace(/\{(\d)\}/g, (_, i) => String(args[Number(i)]))
}
