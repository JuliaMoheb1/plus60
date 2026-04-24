import React, { createContext, useContext, useEffect, useState } from "react";

/* ─────────────────────────────────────────────────────────
   Translation dictionary
   ───────────────────────────────────────────────────────── */
const translations = {
  en: {
    // Nav / common
    "nav.signOut":          "Sign Out",
    "nav.notifications":    "Notifications",
    "nav.noNotifications":  "No notifications yet.",
    "nav.navigation":       "Navigation",
    "lang.toggle":          "عربي",

    // Auth
    "auth.signIn":          "Sign In",
    "auth.signUp":          "Sign Up",
    "auth.email":           "Email address",
    "auth.password":        "Password",
    "auth.signingIn":       "Signing in…",
    "auth.createAccount":   "Create a new account",
    "auth.forgotPassword":  "Forgot your password?",
    "auth.alreadyHave":     "Already have an account?",
    "auth.login":           "Log in",
    "auth.welcomeBack":     "Welcome Back!",
    "auth.signInToContinue":"Sign in to your account to continue",
    "auth.platform":        "+60 Platform · Connecting Seniors with Opportunities",

    // Login hero
    "login.heroTitle":      "Find Your Next Opportunity",
    "login.heroSubtitle":   "The +60 Platform connects experienced professionals over 60 with employers who value wisdom, reliability, and a lifetime of skills.",
    "login.feat1":          "Browse flexible full-time & part-time jobs",
    "login.feat2":          "Exclusive discounts and perks for members",
    "login.feat3":          "A community that respects your experience",

    // Signup
    "signup.createAccount": "Create Your Account",
    "signup.joinToday":     "Join the +60 Platform today",
    "signup.iAm":           "I am a…",
    "signup.accountInfo":   "Account Information",
    "signup.creatingAccount":"Creating account…",
    "signup.signUpAs":      "Sign up as",
    "signup.fullName":      "Full name",
    "signup.username":      "Username",
    "signup.nationalId":    "National ID",
    "signup.personalDetails":"Personal Details",
    "signup.firstName":     "First name",
    "signup.lastName":      "Last name",
    "signup.phoneNumber":   "Phone number",
    "signup.age":           "Age",
    "signup.location":      "Location",
    "signup.workPrefs":     "Work Preferences (optional)",
    "signup.skills":        "Skills (comma separated)",
    "signup.pastExperience":"Past experience",
    "signup.workType":      "Preferred work type",
    "signup.health":        "Health considerations",
    "signup.certificates":  "Certificates / qualifications",
    "signup.companyInfo":   "Company Information",
    "signup.companyName":   "Company name",
    "signup.companyDesc":   "Company description",
    "signup.businessReg":   "Business registration number",
    "signup.city":          "City",
    "signup.workingHours":  "Working hours",
    "signup.jobPrefs":      "Job Preferences (optional)",
    "signup.jobPreferences":"Job preferences",
    "signup.preferredHours":"Preferred working hours",

    // Roles
    "role.senior":   "Senior",
    "role.employer": "Employer",
    "role.sponsor":  "Sponsor",
    "role.admin":    "Admin",
    "role.senior.desc":   "I'm 60+ looking for work",
    "role.employer.desc": "I'm hiring seniors",
    "role.sponsor.desc":  "I want to support seniors",
    "role.admin.desc":    "Platform administrator",

    // Dashboards
    "dash.senior.title":   "Senior Dashboard",
    "dash.senior.sub":     "Find jobs that match your skills.",
    "dash.employer.title": "Employer Dashboard",
    "dash.employer.sub":   "Post jobs and manage applicants.",
    "dash.sponsor.title":  "Sponsor Dashboard",
    "dash.sponsor.sub":    "Add discount offers for seniors.",
    "dash.admin.title":    "Admin Dashboard",
    "dash.admin.sub":      "Manage users and platform reports.",

    // Sidebar nav labels
    "nav.dashboard":      "Dashboard",
    "nav.myApplications": "My Applications",
    "nav.myTasks":        "My Tasks",
    "nav.discounts":      "Discounts",
    "nav.myProfile":      "My Profile",
    "nav.applicants":     "Applicants",
    "nav.companyProfile": "Company Profile",
    "nav.sponsorProfile": "Sponsor Profile",
    "nav.adminProfile":   "Admin Profile",

    // Common UI
    "common.save":       "Save",
    "common.loading":    "Loading…",
    "common.noData":     "No data yet.",
    "common.applyNow":   "Apply Now",
    "common.markDone":   "Mark as Complete",
    "common.edit":       "Edit",
    "common.delete":     "Delete",
    "common.verify":     "Verify",
    "common.unverify":   "Unverify",
    "common.accept":     "Accept",
    "common.reject":     "Reject",
    "common.postJob":    "Post Job",
    "common.saveOffer":  "Save Offer",

    // ForgotPassword
    "forgot.title":    "Forgot Password",
    "forgot.sendCode": "Send Reset Code",
    "forgot.sending":  "Sending…",
    "forgot.backToLogin":"Back to Login",

    // VerifyOTP
    "otp.title":       "Verify Your Email",
    "otp.subtitle":    "Enter the 6-digit code sent to your email.",
    "otp.code":        "Verification code",
    "otp.verify":      "Verify",
    "otp.verifying":   "Verifying…",

    // ResetPassword
    "reset.title":       "Reset Password",
    "reset.resetCode":   "Reset code",
    "reset.newPassword": "New password",
    "reset.submit":      "Reset Password",
    "reset.submitting":  "Resetting…",

    // Applications / Tasks
    "apps.title":    "My Applications",
    "apps.sub":      "Track the status of each job you applied for.",
    "apps.empty":    "You haven't applied to any jobs yet.",
    "apps.employer": "Employer",
    "tasks.title":   "My Tasks",
    "tasks.sub":     "See tasks you are working on and those you have completed.",
    "tasks.inProgress":"In Progress",
    "tasks.completed": "Completed",
    "tasks.noProgress":"No tasks in progress.",
    "tasks.noDone":    "No completed tasks yet.",

    // Discounts
    "discounts.title":   "Discounts for Seniors",
    "discounts.sub":     "Use these offers from sponsors to save money.",
    "discounts.empty":   "No discount offers available right now.",
    "discounts.sponsor": "Sponsor",
    "discounts.expires": "Expires",
    "discounts.off":     "OFF",

    // Applicants page
    "applicants.title":  "Applicants",
    "applicants.sub":    "View seniors who applied to your jobs and accept or reject them.",
    "applicants.select": "Select job",
    "applicants.choose": "Choose a job",
    "applicants.none":   "No applicants yet.",

    // Profiles
    "profile.displayName":   "Display name",
    "profile.firstName":     "First name",
    "profile.lastName":      "Last name",
    "profile.phone":         "Phone number",
    "profile.age":           "Age",
    "profile.nationalId":    "National ID",
    "profile.location":      "Location",
    "profile.skills":        "Skills (comma separated)",
    "profile.pastExp":       "Past experience",
    "profile.workType":      "Preferred work type",
    "profile.health":        "Health considerations",
    "profile.certs":         "Certificates / qualifications",
    "profile.contactName":   "Contact name",
    "profile.companyName":   "Company name",
    "profile.companyDesc":   "Company description",
    "profile.businessReg":   "Business registration number",
    "profile.city":          "City",
    "profile.workingHours":  "Working hours",
    "profile.jobPrefs":      "Job preferences",
    "profile.preferredHours":"Preferred working hours",
    "profile.saveProfile":   "Save Profile",

    // Admin
    "admin.totalUsers": "Total users",
    "admin.totalTasks": "Total tasks",
    "admin.totalOffers":"Total offers",
    "admin.users":      "Users",
    "admin.name":       "Name",
    "admin.email":      "Email",
    "admin.role":       "Role",
    "admin.verified":   "Verified",
    "admin.actions":    "Actions",
    "admin.yes":        "Yes",
    "admin.no":         "No",

    // Stats
    "stats.applied":   "Applications Sent",
    "stats.accepted":  "Accepted",
    "stats.recommended":"Recommended for You",
    "stats.allJobs":   "All Jobs",
    "stats.yourJobs":  "Your Jobs",
    "stats.noJobs":    "No jobs yet. Post your first job above.",
    "stats.addSkills": "Add skills and location to your profile to see recommendations.",

    // Employer form
    "emp.postJob":     "Post a New Job",
    "emp.title":       "Title",
    "emp.description": "Description",
    "emp.skills":      "Required skills (comma separated)",
    "emp.location":    "Location",

    // Sponsor form
    "spon.addOffer":   "Add Discount Offer",
    "spon.title":      "Title",
    "spon.description":"Description",
    "spon.discount":   "Discount %",
    "spon.expiry":     "Expiration date",
    "spon.yourOffers": "Your Offers",
    "spon.noOffers":   "No offers yet.",
    "spon.off":        "% off until",
  },

  ar: {
    // Nav / common
    "nav.signOut":          "تسجيل الخروج",
    "nav.notifications":    "الإشعارات",
    "nav.noNotifications":  "لا توجد إشعارات.",
    "nav.navigation":       "التنقل",
    "lang.toggle":          "English",

    // Auth
    "auth.signIn":          "تسجيل الدخول",
    "auth.signUp":          "إنشاء حساب",
    "auth.email":           "البريد الإلكتروني",
    "auth.password":        "كلمة المرور",
    "auth.signingIn":       "جارٍ الدخول…",
    "auth.createAccount":   "إنشاء حساب جديد",
    "auth.forgotPassword":  "نسيت كلمة المرور؟",
    "auth.alreadyHave":     "لديك حساب بالفعل؟",
    "auth.login":           "تسجيل الدخول",
    "auth.welcomeBack":     "مرحباً بعودتك!",
    "auth.signInToContinue":"سجّل دخولك للمتابعة",
    "auth.platform":        "منصة +60 · ربط كبار السن بالفرص",

    // Login hero
    "login.heroTitle":      "ابحث عن فرصتك القادمة",
    "login.heroSubtitle":   "تربط منصة +60 المهنيين ذوي الخبرة الذين تجاوزوا الستين بأصحاب العمل الذين يقدّرون الحكمة والموثوقية ومهارات العمر.",
    "login.feat1":          "تصفح وظائف مرنة دوام كامل وجزئي",
    "login.feat2":          "خصومات ومزايا حصرية للأعضاء",
    "login.feat3":          "مجتمع يحترم خبرتك ومسيرتك",

    // Signup
    "signup.createAccount": "أنشئ حسابك",
    "signup.joinToday":     "انضم إلى منصة +60 اليوم",
    "signup.iAm":           "أنا…",
    "signup.accountInfo":   "معلومات الحساب",
    "signup.creatingAccount":"جارٍ إنشاء الحساب…",
    "signup.signUpAs":      "إنشاء حساب كـ",
    "signup.fullName":      "الاسم الكامل",
    "signup.username":      "اسم المستخدم",
    "signup.nationalId":    "الرقم الوطني",
    "signup.personalDetails":"البيانات الشخصية",
    "signup.firstName":     "الاسم الأول",
    "signup.lastName":      "اسم العائلة",
    "signup.phoneNumber":   "رقم الهاتف",
    "signup.age":           "العمر",
    "signup.location":      "الموقع",
    "signup.workPrefs":     "تفضيلات العمل (اختياري)",
    "signup.skills":        "المهارات (مفصولة بفاصلة)",
    "signup.pastExperience":"الخبرة السابقة",
    "signup.workType":      "نوع العمل المفضل",
    "signup.health":        "اعتبارات صحية",
    "signup.certificates":  "الشهادات والمؤهلات",
    "signup.companyInfo":   "معلومات الشركة",
    "signup.companyName":   "اسم الشركة",
    "signup.companyDesc":   "وصف الشركة",
    "signup.businessReg":   "رقم التسجيل التجاري",
    "signup.city":          "المدينة",
    "signup.workingHours":  "ساعات العمل",
    "signup.jobPrefs":      "تفضيلات الوظيفة (اختياري)",
    "signup.jobPreferences":"تفضيلات الوظيفة",
    "signup.preferredHours":"ساعات العمل المفضلة",

    // Roles
    "role.senior":   "كبير السن",
    "role.employer": "صاحب عمل",
    "role.sponsor":  "راعي",
    "role.admin":    "مدير",
    "role.senior.desc":   "أبحث عن عمل (60+)",
    "role.employer.desc": "أرغب في توظيف كبار السن",
    "role.sponsor.desc":  "أرغب في دعم كبار السن",
    "role.admin.desc":    "مدير المنصة",

    // Dashboards
    "dash.senior.title":   "لوحة تحكم كبار السن",
    "dash.senior.sub":     "ابحث عن وظائف تناسب مهاراتك.",
    "dash.employer.title": "لوحة تحكم صاحب العمل",
    "dash.employer.sub":   "أضف وظائف وأدر المتقدمين.",
    "dash.sponsor.title":  "لوحة تحكم الراعي",
    "dash.sponsor.sub":    "أضف عروض خصم لكبار السن.",
    "dash.admin.title":    "لوحة تحكم المدير",
    "dash.admin.sub":      "إدارة المستخدمين وتقارير المنصة.",

    // Sidebar nav labels
    "nav.dashboard":      "الرئيسية",
    "nav.myApplications": "طلباتي",
    "nav.myTasks":        "مهامي",
    "nav.discounts":      "الخصومات",
    "nav.myProfile":      "ملفي الشخصي",
    "nav.applicants":     "المتقدمون",
    "nav.companyProfile": "ملف الشركة",
    "nav.sponsorProfile": "ملف الراعي",
    "nav.adminProfile":   "ملف المدير",

    // Common UI
    "common.save":       "حفظ",
    "common.loading":    "جارٍ التحميل…",
    "common.noData":     "لا توجد بيانات.",
    "common.applyNow":   "تقدّم الآن",
    "common.markDone":   "انتهيت",
    "common.edit":       "تعديل",
    "common.delete":     "حذف",
    "common.verify":     "توثيق",
    "common.unverify":   "إلغاء التوثيق",
    "common.accept":     "قبول",
    "common.reject":     "رفض",
    "common.postJob":    "نشر وظيفة",
    "common.saveOffer":  "حفظ العرض",

    // ForgotPassword
    "forgot.title":    "نسيت كلمة المرور",
    "forgot.sendCode": "إرسال رمز الاستعادة",
    "forgot.sending":  "جارٍ الإرسال…",
    "forgot.backToLogin":"العودة لتسجيل الدخول",

    // VerifyOTP
    "otp.title":       "تحقق من بريدك الإلكتروني",
    "otp.subtitle":    "أدخل الرمز المكوّن من 6 أرقام المرسل إلى بريدك.",
    "otp.code":        "رمز التحقق",
    "otp.verify":      "تحقق",
    "otp.verifying":   "جارٍ التحقق…",

    // ResetPassword
    "reset.title":       "إعادة تعيين كلمة المرور",
    "reset.resetCode":   "رمز الاستعادة",
    "reset.newPassword": "كلمة المرور الجديدة",
    "reset.submit":      "إعادة تعيين",
    "reset.submitting":  "جارٍ الإعادة…",

    // Applications / Tasks
    "apps.title":    "طلباتي",
    "apps.sub":      "تابع حالة طلبات التوظيف.",
    "apps.empty":    "لم تتقدم لأي وظيفة بعد.",
    "apps.employer": "صاحب العمل",
    "tasks.title":   "مهامي",
    "tasks.sub":     "المهام الجارية والمكتملة.",
    "tasks.inProgress":"قيد التنفيذ",
    "tasks.completed": "مكتملة",
    "tasks.noProgress":"لا توجد مهام قيد التنفيذ.",
    "tasks.noDone":    "لا توجد مهام مكتملة بعد.",

    // Discounts
    "discounts.title":   "خصومات لكبار السن",
    "discounts.sub":     "استفد من هذه العروض من الرعاة.",
    "discounts.empty":   "لا توجد عروض خصم متاحة الآن.",
    "discounts.sponsor": "الراعي",
    "discounts.expires": "تنتهي في",
    "discounts.off":     "خصم",

    // Applicants page
    "applicants.title":  "المتقدمون",
    "applicants.sub":    "اطّلع على المتقدمين واقبل أو ارفض طلباتهم.",
    "applicants.select": "اختر وظيفة",
    "applicants.choose": "اختر وظيفة",
    "applicants.none":   "لا يوجد متقدمون بعد.",

    // Profiles
    "profile.displayName":   "الاسم المعروض",
    "profile.firstName":     "الاسم الأول",
    "profile.lastName":      "اسم العائلة",
    "profile.phone":         "رقم الهاتف",
    "profile.age":           "العمر",
    "profile.nationalId":    "الرقم الوطني",
    "profile.location":      "الموقع",
    "profile.skills":        "المهارات (مفصولة بفاصلة)",
    "profile.pastExp":       "الخبرة السابقة",
    "profile.workType":      "نوع العمل المفضل",
    "profile.health":        "اعتبارات صحية",
    "profile.certs":         "الشهادات والمؤهلات",
    "profile.contactName":   "اسم جهة الاتصال",
    "profile.companyName":   "اسم الشركة",
    "profile.companyDesc":   "وصف الشركة",
    "profile.businessReg":   "رقم التسجيل التجاري",
    "profile.city":          "المدينة",
    "profile.workingHours":  "ساعات العمل",
    "profile.jobPrefs":      "تفضيلات الوظيفة",
    "profile.preferredHours":"ساعات العمل المفضلة",
    "profile.saveProfile":   "حفظ الملف الشخصي",

    // Admin
    "admin.totalUsers": "إجمالي المستخدمين",
    "admin.totalTasks": "إجمالي المهام",
    "admin.totalOffers":"إجمالي العروض",
    "admin.users":      "المستخدمون",
    "admin.name":       "الاسم",
    "admin.email":      "البريد الإلكتروني",
    "admin.role":       "الدور",
    "admin.verified":   "موثّق",
    "admin.actions":    "إجراءات",
    "admin.yes":        "نعم",
    "admin.no":         "لا",

    // Stats
    "stats.applied":   "الطلبات المرسلة",
    "stats.accepted":  "المقبولة",
    "stats.recommended":"موصى به لك",
    "stats.allJobs":   "جميع الوظائف",
    "stats.yourJobs":  "وظائفك",
    "stats.noJobs":    "لا توجد وظائف بعد. أضف أولى وظائفك.",
    "stats.addSkills": "أضف مهاراتك وموقعك للحصول على توصيات.",

    // Employer form
    "emp.postJob":     "نشر وظيفة جديدة",
    "emp.title":       "العنوان",
    "emp.description": "الوصف",
    "emp.skills":      "المهارات المطلوبة (مفصولة بفاصلة)",
    "emp.location":    "الموقع",

    // Sponsor form
    "spon.addOffer":   "إضافة عرض خصم",
    "spon.title":      "العنوان",
    "spon.description":"الوصف",
    "spon.discount":   "نسبة الخصم %",
    "spon.expiry":     "تاريخ الانتهاء",
    "spon.yourOffers": "عروضك",
    "spon.noOffers":   "لا توجد عروض بعد.",
    "spon.off":        "% خصم حتى",
  },
};

/* ─────────────────────────────────────────────────────────
   Context
   ───────────────────────────────────────────────────────── */
const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(
    () => localStorage.getItem("plus60-lang") || "en"
  );

  const setLang = (newLang) => {
    setLangState(newLang);
    localStorage.setItem("plus60-lang", newLang);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRTL: lang === "ar" }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
