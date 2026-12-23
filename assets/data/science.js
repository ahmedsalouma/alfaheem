/* Science · Grade 6 primary · first term 2026/2027 (new curriculum: 10 chapters).
   This file holds the structure. The lessons and chapter quizzes are filled in by
   science.a.js (chapters 1 to 4) and science.b.js (chapters 5 to 10) with G6.lessons() and G6.quiz(). */
G6.subject({
  id: 'science',
  title: { en: 'Science', ar: 'العلوم' },
  color: 'green',
  icon: 'assets/icons/science/subject-science.svg',
  contentLang: null,
  source: { en: 'Egyptian curriculum, Grade 6 primary, first term 2026/2027 (new Science book, 10 chapters)', ar: 'المنهج المصري، الصف السادس الابتدائي، الفصل الدراسي الأول 2026/2027 (كتاب العلوم الجديد، 10 فصول)' },
  units: [
    { id: 'u1', no: 1, title: { en: 'Conditions for Burning', ar: 'شروط الاحتراق' }, lessons: [
      { id: 'u1l1', no: '1', ready: false, title: { en: 'How Things Burn and Air', ar: 'الاحتراق والهواء' } },
      { id: 'u1l2', no: '2', ready: false, title: { en: 'The Role of Oxygen', ar: 'دور الأكسجين' } },
      { id: 'u1l3', no: '3', ready: false, title: { en: 'Air After Burning', ar: 'الهواء بعد الاحتراق' } } ], quiz: [] },
    { id: 'u2', no: 2, title: { en: 'Respiration', ar: 'التنفس' }, lessons: [
      { id: 'u2l1', no: '1', ready: false, title: { en: 'How Breathing Works', ar: 'كيف نتنفس' } },
      { id: 'u2l2', no: '2', ready: false, title: { en: 'How Lungs Work', ar: 'كيف تعمل الرئتان' } } ], quiz: [] },
    { id: 'u3', no: 3, title: { en: 'Digestion', ar: 'الهضم' }, lessons: [
      { id: 'u3l1', no: '1', ready: false, title: { en: 'Where Food Goes', ar: 'رحلة الطعام' } },
      { id: 'u3l2', no: '2', ready: false, title: { en: 'The Function of Saliva', ar: 'وظيفة اللعاب' } },
      { id: 'u3l3', no: '3', ready: false, title: { en: 'How Absorption Works', ar: 'كيف يحدث الامتصاص' } } ], quiz: [] },
    { id: 'u4', no: 4, title: { en: 'Blood Circulation and Excretion', ar: 'الدورة الدموية والإخراج' }, lessons: [
      { id: 'u4l1', no: '1', ready: false, title: { en: 'Heart and Blood', ar: 'القلب والدم' } },
      { id: 'u4l2', no: '2', ready: false, title: { en: 'How the Kidneys Work', ar: 'كيف تعمل الكليتان' } },
      { id: 'u4l3', no: '3', ready: false, title: { en: 'Various Organs', ar: 'أعضاء تعمل معًا' } } ], quiz: [] },
    { id: 'u5', no: 5, title: { en: 'Photosynthesis', ar: 'البناء الضوئي' }, lessons: [
      { id: 'u5l1', no: '1', ready: false, title: { en: 'Sunlight and Starch', ar: 'ضوء الشمس والنشا' } },
      { id: 'u5l2', no: '2', ready: false, title: { en: 'Gas Exchange', ar: 'تبادل الغازات' } } ], quiz: [] },
    { id: 'u6', no: 6, title: { en: 'Transportation of Water in Plants', ar: 'انتقال الماء في النبات' }, lessons: [
      { id: 'u6l1', no: '1', ready: false, title: { en: 'Transpiration', ar: 'النتح' } },
      { id: 'u6l2', no: '2', ready: false, title: { en: 'The Path of Water', ar: 'مسار الماء' } } ], quiz: [] },
    { id: 'u7', no: 7, title: { en: 'Food Chain', ar: 'السلسلة الغذائية' }, lessons: [
      { id: 'u7l1', no: '1', ready: false, title: { en: 'Food Chain', ar: 'السلسلة الغذائية' } },
      { id: 'u7l2', no: '2', ready: false, title: { en: 'Living Organisms, Air, and Water', ar: 'الكائنات الحية والهواء والماء' } } ], quiz: [] },
    { id: 'u8', no: 8, title: { en: 'Food Chains in Egypt', ar: 'السلاسل الغذائية في مصر' }, lessons: [
      { id: 'u8l1', no: '1', ready: false, title: { en: 'Desert and Nile Food Chains', ar: 'السلاسل الغذائية في الصحراء ونهر النيل' } } ], quiz: [] },
    { id: 'u9', no: 9, title: { en: 'Properties of Solutions', ar: 'خواص المحاليل' }, lessons: [
      { id: 'u9l1', no: '1', ready: false, title: { en: 'Grouping Solutions', ar: 'تصنيف المحاليل' } },
      { id: 'u9l2', no: '2', ready: false, title: { en: 'What Is Dissolved in Solutions', ar: 'ما الذي يذوب في المحاليل' } } ], quiz: [] },
    { id: 'u10', no: 10, title: { en: 'Reaction Between Solutions and Metals', ar: 'التفاعل بين المحاليل والفلزات' }, lessons: [
      { id: 'u10l1', no: '1', ready: false, title: { en: 'Aqueous Solutions and Metals', ar: 'المحاليل المائية والفلزات' } },
      { id: 'u10l2', no: '2', ready: false, title: { en: 'What Is Left After Evaporation', ar: 'ما الذي يتبقى بعد التبخير' } } ], quiz: [] }
  ]
});
