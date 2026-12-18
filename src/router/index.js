import { createRouter, createWebHistory } from 'vue-router'
import { getAuth, normalizeRole } from '../utils/auth'
import { updateMeta } from '../utils/seo'
import { getCourseBySlug } from '../data/courseCatalog'
const Home = () => import("../pages/HomePage.vue")
import DefaultBase from '../components/base/DefaultBase.vue'
const About = () => import("../pages/AboutPage.vue")
const Contact = () => import("../pages/ContactPage.vue")
const Careers = () => import("../pages/CareersPage.vue")
const NotesPage = () => import('../pages/NotesPage.vue')
const YoutubePage = () => import('../pages/YoutubePage.vue')
const BooksPage = () => import('../pages/BooksPage.vue')
const SignUpPage = () => import('../pages/SignUpPage.vue')
const LoginPage = () => import('../pages/LoginPage.vue')
const ForgotPage = () => import('../pages/ForgotPage.vue')
const CoursesPage = () => import('../pages/CoursesPage.vue')
const ExploreCoursePage = () => import('../pages/ExploreCoursePage.vue')
const TermsPage = () => import('../pages/TermsPage.vue')
const PrivacyPolicyPage = () => import('../pages/PrivacyPolicyPage.vue')
const RefundPolicy = () => import('../pages/RefundPolicyPage.vue')
const ErrorPage = () => import('../pages/ErrorPage.vue')
const StudentDashboardPage = () => import('../pages/student_temp/StudentDashboardPage.vue')
const StudentDefaultPage = () => import('../components/student_base/StudentDefaultPage.vue')
const StudentHomePage = () => import('../pages/student_temp/StudentHomePage.vue')
const StudentCoursesPage = () => import('../pages/student_temp/StudentCoursesPage.vue')
const StudentTestsPage = () => import('../pages/student_temp/StudentTestsPage.vue')
const StudentTestResultsPage = () => import('../pages/student_temp/StudentTestResultsPage.vue')
const StudentAssignmentsPage = () => import('../pages/student_temp/StudentAssignmentsPage.vue')
const StudentLiveClassPage = () => import('../pages/student_temp/StudentLiveClassPage.vue')

const AdminDefaultPage = () => import('../components/admin_base/AdminDefaultPage.vue')
const AdminDashboardPage = () => import('../pages/admin_temp/AdminDashboardPage.vue')
const AdminCourses = () => import('../composable/admin_comp/Courses.vue')
const AdminCourseDetail = () => import('../composable/admin_comp/CourseDetail.vue')
const AdminAssignmentQuestions = () => import('../composable/admin_comp/AssignmentQuestions.vue')
const AdminUsersPage = () => import('../pages/admin_temp/AdminUsersPage.vue')
const AdminUserInsightsPage = () => import('../pages/admin_temp/AdminUserInsightsPage.vue')
// import AdminAssignmentsPage from '../pages/admin_temp/AssignmentPage.vue/index.js'
const AdminNotificationsPage = () => import('../pages/admin_temp/AdminNotificationsPage.vue')
const AdminTestsPage = () => import('../pages/admin_temp/TestsPage.vue')
const AdminTestResultsPage = () => import('../pages/admin_temp/TestResultsPage.vue')
const AdminTestQuestions = () => import('../composable/admin_comp/TestQuestions.vue')
const AdminProfilePage = () => import('../pages/admin_temp/admin_profile_dropdown_temp/AdminProfilePage.vue')
const AdminSettingsPage = () => import('../pages/admin_temp/admin_profile_dropdown_temp/AdminSettingsPage.vue')
const AdminManagementPage = () => import('../pages/admin_temp/admin_profile_dropdown_temp/AdminManagementPage.vue')
const AdminAuditTrailPage = () => import('../pages/admin_temp/admin_profile_dropdown_temp/AdminAuditTrailPage.vue')
const AdminHelpPage = () => import('../pages/admin_temp/admin_profile_dropdown_temp/AdminHelpPage.vue')
const AdminLiveClassPage = () => import('../pages/admin_temp/AdminLiveClassPage.vue')
import liveClassRoutes from './liveClassRoutes'

// courses details pages
const python_course = () => import('../pages/courses_details_pages/python_course.vue')
const sql_course = () => import('../pages/courses_details_pages/sql_course.vue')
const web_dev_bootcamp_course = () => import('../pages/courses_details_pages/web-dev_bootcamp_course.vue')
const CheatSheet = () => import('../components/CheatSheetComponents/CheatSheet.vue')
const CertificateGeneratorPage = () => import('../pages/admin_temp/CertificateGeneratorPage.vue')
const MyCertificates = () => import('../pages/student_temp/MyCertificates.vue')
const CertificateVerify = () => import('../pages/CertificateVerify.vue')
const CredentialVerify = () => import('../pages/CredentialVerify.vue')
const CredentialManagementPage = () => import('../pages/admin_temp/CredentialManagementPage.vue')
const AssignmentSubmissions = () => import('../pages/admin_temp/AssignmentSubmissions.vue')
const Assignment = () => import('../pages/admin_temp/Assignment.vue')
const AssignmentPage = () => import('../pages/admin_temp/AssignmentPage.vue')
const AssignmentEachStudentSubmission = () => import('../pages/admin_temp/AssignmentEachStudentSubmission.vue')
const GradeCalculator = () => import('../pages/GradeCalculator.vue')
const PaymentStatus = () => import('../pages/enrollments_temp/PaymentStatus.vue')
const GameZonePage = () => import('../components/base/gameZone.vue')
const pythonCompiler = () => import('../components/base/pythonCompiler.vue')
const scheduleMaker = () => import('../components/base/scheduleMaker.vue')
const badgeStudio = () => import('../components/base/badgeStudio.vue')
const idCardGenerator = () => import('../components/base/idCardGenerator.vue')
const DevelopmentCompiler = () => import('../components/base/develpmentCompiler.vue')
const BootcampPage = () => import('../pages/BootcampPage.vue')
const BootcampSuccessPage = () => import('../pages/BootcampSuccessPage.vue')
const AdminBootcampManagement = () => import('../pages/admin_temp/AdminBootcampManagement.vue')
const AdminChatbotPage = () => import('../pages/admin_temp/AdminChatbotPage.vue')
const EmployeeLoginPage = () => import('../pages/EmployeeLoginPage.vue')
const EmployeePortalPage = () => import('../pages/EmployeePortalPage.vue')
const AdminHRPage = () => import('../pages/admin_temp/AdminHRPage.vue')

const routes = [
  {
    path: '/',
    component: DefaultBase,
    children: [
      {
        path: '/',
        name: 'Home',
        component: Home,
        meta: {
          title: 'Home',
          description: 'Explore courses, resources and live classes at Educational Society.'
        }
      },

      {
        path: '/about',
        alias: '/about-educational-society',
        name: 'About',
        component: About,
        meta: {
          title: 'About Educational Society',
          description: 'Learn about Educational Society, an online EdTech platform providing practical programming and computer skills education for students in India.',
          canonical: 'https://www.educationalsociety.in/about-educational-society'
        }
      },

      {
        path: '/contact',
        name: 'Contact',
        component: Contact,
        meta: {
          title: 'Contact',
          description: 'Get in touch with Educational Society for support and partnerships.'
        }
      },

      {
        path: '/careers',
        name: 'Careers',
        component: Careers,
        meta: {
          title: 'Careers',
          description: 'Explore career opportunities and open positions at Educational Society.'
        }
      },

      {
        path: '/courses',
        name: 'Courses',
        component: CoursesPage,
        meta: {
          title: 'Courses',
          description: 'Browse available courses and learning paths.'
        }
      },

      {
        path: '/bootcamp',
        name: 'Bootcamp',
        component: BootcampPage,
        meta: {
          title: 'Free 7 Days Coding Bootcamp | Learn Python & Web Development',
          description: 'Join Educational Society\'s free 7-day online coding bootcamp. Learn Python, HTML, CSS, JavaScript, and coding fundamentals through practical learning.',
          canonical: 'https://www.educationalsociety.in/bootcamp',
          faq: [
            { question: 'Is the bootcamp really free?', answer: 'Educational Society describes the bootcamp as free to join, with no registration fee listed.' },
            { question: 'Do I need coding experience?', answer: 'No previous coding experience is required for the beginner bootcamp.' },
            { question: 'Is the bootcamp online or offline?', answer: 'The bootcamp is conducted online.' },
            { question: 'Will I receive a certificate?', answer: 'The website indicates that a completion certificate is available according to bootcamp program rules.' },
          ],
        }
      },

      {
        path: '/bootcamp/success',
        name: 'BootcampSuccess',
        component: BootcampSuccessPage,
        meta: { title: 'Bootcamp Registration Successful', robots: 'noindex,nofollow' }
      },

      {
        path: '/resource/notes',
        name: 'Notes',
        component: NotesPage,
        meta: { requiresAuth: true, role: 'student',
          title: 'Notes',
          description: 'Access study notes and materials for your courses.'
         }
      },

      {
        path: '/resource/youtube',
        name: 'Youtube',
        component: YoutubePage,
        meta: { requiresAuth: true, role: 'student',
          title: 'Youtube',
          description: 'Access educational videos and tutorials.'
        }
      },

      {
        path: '/resource/books',
        name: 'Books',
        component: BooksPage,
        meta: { requiresAuth: true, role: 'student',
          title: 'Books',
          description: 'Access educational books and resources.'
        }
      },

      {
        path: '/signup',
        name: 'Signup',
        component: SignUpPage,
        meta: { title: 'Student-Sign Up', description: 'Create an account to access courses and resources.' }
      },
      
      {
        path: '/login',
        name: 'Login',
        component: LoginPage,
        meta: { title: 'Student-Login', description: 'Sign in to your Educational Society account.' }
      },

      {
        path: '/forgot/password',
        name: 'Forgot',
        component: ForgotPage,
        meta: { title: 'Forgot Password', description: 'Reset your password if you have forgotten it.' }
      },

      {
        path: '/terms',
        name: 'Terms',
        component: TermsPage,
        meta: { title: 'Terms & Conditions', description: 'Terms and conditions of Educational Society.' }
      },

      {
        path: '/privacy',
        name: 'Privacy',
        component: PrivacyPolicyPage,
        meta: { title: 'Privacy Policy', description: 'Privacy policy and data handling practices.' }
      },

      {
        path: '/refund',
        name: 'Refund',
        component: RefundPolicy,
        meta: { title: 'Refund Policy', description: 'Information about refunds and cancellations.' }
      },
      
      // verify certificate route
      {
        path: '/verify-certificate/:token?',
        name: 'CertificateVerify',
        component: CertificateVerify,
        meta: { title: 'Verify Certificate', description: 'Verify the authenticity of a certificate issued by Educational Society.' }
      },
      {
        path: '/verify-credential/:token?',
        name: 'CredentialVerify',
        component: CredentialVerify,
        meta: { title: 'Verify Credential', description: 'Verify an internship, job, certificate or other credential.' }
      },

      {
        path: '/grade-calculator',
        name: 'GradeCalculator',
        component: GradeCalculator,
        meta: { title: 'Grade Calculator', description: 'Calculate your grades and Marks easily.' }
      },

      {
        path: '/game-zone',
        name: 'GameZone',
        component: GameZonePage,
        meta: { title: 'Game Zone', description: 'Access educational games and activities.' }
      },

      {
        path: '/python-compiler',
        name: 'PythonCompiler',
        component: pythonCompiler,
        meta: { title: 'Python Compiler', description: 'Write and execute Python code in the browser.' }
      },

      {
        path: '/schedule-maker',
        name: 'ScheduleMaker',
        component: scheduleMaker,
        meta: { title: 'Schedule Maker', description: 'Create and manage your schedules.' }
      },

      {
        path: '/badge-studio',
        name: 'BadgeStudio',
        component: badgeStudio,
        meta: { title: 'Badge Studio', description: 'Create and manage badges for students.' }
      },

      {
        path: '/admin/id-card-generator',
        name: 'IDCardGenerator',
        component: idCardGenerator,
        meta: { title: 'ID Card Generator', description: 'Generate ID cards for students and staff.', requiresAuth: true, role: 'admin' }
      },

      {
        path: '/development/compiler',
        name: 'DevelopmentCompiler',
        component: DevelopmentCompiler,
        meta: { title: 'Development Compiler', description: 'A development compiler for testing and debugging code.' }
      }

    ]
  },

  {
    path: '/student',
    component: StudentDefaultPage,
    children: [
      {
        path: '/student/home',
        name: 'StudentHome',
        component: StudentHomePage,
        meta: { requiresAuth: true, role: 'student' }
      },

      {
        path: '/student/dashboard',
        name: 'StudentDashboard',
        component: StudentDashboardPage,
        meta: { requiresAuth: true, role: 'student',
          title: 'Student Dashboard',
          description: 'Access your courses, tests, assignments, and notifications from the student dashboard.'
         }
      },

      {
        path: '/student/courses',
        name: 'StudentCourses',
        component: StudentCoursesPage,
        meta: { requiresAuth: true, role: 'student',
          title: 'Student Courses',
          description: 'Browse and access your enrolled courses.'
         }
      },

      {
        path: '/student/tests',
        name: 'StudentTests',
        component: StudentTestsPage,
        meta: { requiresAuth: true, role: 'student',
          title: 'Student Tests',
          description: 'Take and manage your tests.'
         }
      },
      {
        path: '/student/tests/:id/results',
        name: 'StudentTestResults',
        component: StudentTestResultsPage,
        meta: { requiresAuth: true, role: 'student',
          title: 'Student Test Results',
          description: 'View the results of your tests.'
         }
      },

      {
        path: '/student/assignments',
        name: 'StudentAssignments',
        component: StudentAssignmentsPage,
        meta: { requiresAuth: true, role: 'student',
          title: 'Student Assignments',
          description: 'View and submit your assignments.'
         }
      },

      {
        path: '/student/notifications',
        name: 'StudentNotifications',
        component: () => import('../pages/student_temp/StudentNotificationsPage.vue'),
        meta: { requiresAuth: true, role: 'student',
          title: 'Student Notifications',
          description: 'Stay updated with the latest news and announcements.'
         }
      },

      {
        path: '/student/profile',
        name: 'StudentProfile',
        component: () => import('../pages/student_temp/student_profile_dropdown/StudentProfilePage.vue'),
        meta: { requiresAuth: true, role: 'student',
          title: 'Student Profile',
          description: 'Manage your profile information and preferences.'
         }
      }, 

      {
        path: '/student/settings',
        name: 'StudentSettings',
        component: () => import('../pages/student_temp/student_profile_dropdown/StudentSettingsPage.vue'),
        meta: { requiresAuth: true, role: 'student',
          title: 'Student Settings',
          description: 'Manage your account settings and preferences.'
         }
      },

      {
        path: '/student/help',
        name: 'StudentHelp',
        component: () => import('../pages/student_temp/student_profile_dropdown/StudentHelpPage.vue'),
        meta: { requiresAuth: true, role: 'student',
          title: 'Student Help',
          description: 'Get assistance and support for your student account.'
         }
      },

      {
        path: '/student/my-purchase',
        name: 'StudentMyPurchase',
        component: () => import('../pages/student_temp/student_profile_dropdown/MyPurchase.vue'),
        meta: { requiresAuth: true, role: 'student',
          title: 'Student My Purchase',
          description: 'View your purchase history and manage your orders.'
         }
      },

      // path to enroll in a course
      {
        path: '/courses/:id/enroll',
        name: 'CourseEnrollment',
        component: () => import('../pages/enrollments_temp/CourseEnrollmentPage.vue'),
        meta: { requiresAuth: true, role: 'student',
          title: 'Course Enrollment',
          description: 'Enroll in a course and start learning.'
         }
      },

      {
        path: '/payment-status',
        name: 'PaymentStatus',
        component: PaymentStatus,
        meta: { requiresAuth: false }
      },

      // path for live class page
      {
        path: '/student/live-class',
        name: 'StudentLiveClass',
        component: StudentLiveClassPage,
        meta: { requiresAuth: true, role: 'student',
          title: 'Student Live Class',
          description: 'Join live classes and interact with instructors.'
         }
      },

      // student certificates page
      {
        path: '/my-certificates',
        name: 'StudentMyCertificates',
        component: MyCertificates,
        meta: { requiresAuth: true, role: 'student',
          title: 'Student My Certificates',
          description: 'View your earned certificates.'
         }
      }
    ]
  },

  {
    path: '/course/:id',
    name: 'CourseDetail',
    component: () => import('../pages/courses_temp/CourseDetailPage.vue'),
  },

  ...liveClassRoutes,

  {
    path: '/admin',
    component: AdminDefaultPage,
    children: [
      {
        path: '/admin/dashboard',
        name: 'AdminDashboardHome',
        component: AdminDashboardPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Dashboard',
          description: 'Access the admin dashboard to manage courses, users, and system settings.'
         }
      },

      {
        path: '/admin/courses',
        name: 'AdminCourses',
        component: AdminCourses,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Courses',
          description: 'Manage courses and their details.'
         }
      },
      {
        path: '/admin/bootcamps',
        name: 'AdminBootcampManagement',
        component: AdminBootcampManagement,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Bootcamp Management',
          description: 'Create bootcamps and manage registrations.'
        }
      },
      {
        path: '/admin/chatbot',
        name: 'AdminChatbot',
        component: AdminChatbotPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Chatbot Management',
          description: 'Review EduAssist usage and manage its knowledge documents.'
        }
      },
      {
        path: '/admin/courses/:id',
        name: 'AdminCourseDetail',
        component: AdminCourseDetail,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Course Detail',
          description: 'View and manage course details.'
         }
      },
      // {
      //   path: '/admin/assignments',
      //   name: 'AdminAssignments',
      //   component: AdminAssignmentsPage,
      //   meta: { requiresAuth: true, role: 'admin' }
      // },
      {
        path: '/admin/tests',
        name: 'AdminTests',
        component: AdminTestsPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Tests',
          description: 'Manage tests and their details.'
         }
      },
      {
        path: '/admin/notifications',
        name: 'AdminNotifications',
        component: AdminNotificationsPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Notifications',
          description: 'Manage system notifications.'
         }
      },
      {
        path: '/admin/assignments/:id',
        name: 'AdminAssignmentQuestions',
        component: AdminAssignmentQuestions,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Assignment Questions',
          description: 'Manage assignment questions and their details.'
         }
      },
      {
        path: '/admin/tests/:id',
        name: 'AdminTestQuestions',
        component: AdminTestQuestions,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Test Questions',
          description: 'Manage test questions and their details.'
         }
      },
      {
        path: '/admin/tests/:id/results',
        name: 'AdminTestResults',
        component: AdminTestResultsPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Test Results',
          description: 'View test results and performance analytics.'
         }
      },

      {
        path: '/admin/users',
        name: 'AdminUsers',
        component: AdminUsersPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Users',
          description: 'Manage user accounts and their details.'
         }
      },
      {
        path: '/admin/users/:id/insights',
        name: 'AdminUserInsights',
        component: AdminUserInsightsPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin User Insights',
          description: 'View insights and analytics for individual users.'
         }
      },
      {
        path: '/admin/profile',
        name: 'AdminProfile',
        component: AdminProfilePage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Profile',
          description: 'Manage your admin profile and settings.'
         }
      },
      {
        path: '/admin/settings',
        name: 'AdminSettings',
        component: AdminSettingsPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Settings',
          description: 'Manage system settings and configurations.'
         }
      },
      {
        path: '/admin/management',
        name: 'AdminManagement',
        component: AdminManagementPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Management',
          description: 'Manage administrative functions and features.'
         }
      },
      {
        path: '/admin/audit',
        name: 'AdminAuditTrail',
        component: AdminAuditTrailPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Audit Trail',
          description: 'View and manage audit trails for administrative actions.'
         }
      },
      {
        path: '/admin/help',
        name: 'AdminHelp',
        component: AdminHelpPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Help',
          description: 'Get assistance and support for administrative functions.'
         }
      },

      // path to admin live class management page
      {
        path: '/admin/live-classes',
        name: 'AdminLiveClasses',
        component: AdminLiveClassPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Live Classes',
          description: 'Manage live classes and their details.'
         }
      },

      // certificate management routes
      {
        path: '/admin/certificates',
        name: 'AdminCertificates',
        component: CertificateGeneratorPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Certificates',
          description: 'Manage certificates and their details.'
         }
      },
      {
        path: '/admin/credentials',
        name: 'AdminCredentials',
        component: CredentialManagementPage,
        meta: { requiresAuth: true, role: 'admin', title: 'Credential Verification' }
      },
      // assignment management routes
      {
        path: '/admin/assignments',
        name: 'Assignments',
        component: Assignment,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Assignments',
          description: 'Manage assignments and their details.'
         }
      },
      {
        path: '/admin/assignments/:assignmentId',
        name: 'AdminAssignment',
        component: AssignmentPage,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Admin Assignment',
          description: 'View and manage a specific assignment.'
         }
      },

      {
        path: '/admin/assignments/submissions',
        name: 'AssignmentSubmissions',
        component: AssignmentSubmissions,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Assignment Submissions',
          description: 'View and manage assignment submissions.'
         }
      },

      {
        path: '/admin/assignments/student-submission',
        name: 'AssignmentEachStudentSubmission',
        component: AssignmentEachStudentSubmission,
        meta: { requiresAuth: true, role: 'admin',
          title: 'Student Assignment Submission',
          description: 'View and manage individual student assignment submissions.'
         }
      }

    ]
  },

  {
    path: '/employee/login',
    name: 'EmployeeLogin',
    component: EmployeeLoginPage,
    meta: { title: 'Employee Login', description: 'Sign in to the Educational Society employee portal.' }
  },
  {
    path: '/employee/forgot-password',
    name: 'EmployeeForgotPassword',
    component: EmployeeLoginPage,
    meta: { title: 'Employee Password Recovery' }
  },
  {
    path: '/employee/reset-password',
    name: 'EmployeeResetPassword',
    component: EmployeeLoginPage,
    meta: { title: 'Reset Employee Password' }
  },
  {
    path: '/employee/activate',
    name: 'EmployeeActivate',
    component: EmployeeLoginPage,
    meta: { title: 'Activate Employee Account' }
  },
  ...['dashboard', 'attendance', 'leaves', 'queries', 'profile', 'notifications', 'settings'].map((section) => ({
    path: `/employee/${section}`,
    name: `Employee${section[0].toUpperCase()}${section.slice(1)}`,
    component: EmployeePortalPage,
    meta: {
      requiresAuth: true,
      role: ['employee', 'intern'],
      loginPath: '/employee/login',
      title: `Employee ${section}`,
    },
  })),
  ...[
    'dashboard',
    'employees',
    'attendance',
    'attendance-corrections',
    'leaves',
    'queries',
    'holidays',
    'settings',
    'reports',
    'audit-logs',
  ].map((section) => ({
    path: `/admin/hr/${section}`,
    name: `AdminHR${section.replace(/(^|-)(\w)/g, (_, __, letter) => letter.toUpperCase())}`,
    component: AdminHRPage,
    meta: { requiresAuth: true, role: ['admin', 'hr_admin'], title: `HR ${section}` },
  })),
  {
    path: '/admin/hr/employees/create',
    name: 'AdminHREmployeeCreate',
    component: AdminHRPage,
    meta: { requiresAuth: true, role: ['admin', 'hr_admin'], title: 'Create HR employee' },
  },
  {
    path: '/admin/hr/employees/:id',
    name: 'AdminHREmployeeDetail',
    component: AdminHRPage,
    meta: { requiresAuth: true, role: ['admin', 'hr_admin'], title: 'HR employee details' },
  },

  {
    path: '/error',
    name: 'ErrorPage',
    component: ErrorPage,
    meta: { title: 'Error', description: 'An error occurred while processing your request.' }
  },

  // website map
  {
    path: '/website-map',
    name: 'WebsiteMap',
    component: () => import('../pages/WebsiteMap.vue'),
    meta: { requiresAuth: true, title: 'Website Map', description: 'View the structure and navigation of the website.' }
  },

  // courses details pages
  {
    path: '/courses/python-course',
    name: 'PythonCourse',
    component: python_course,
    meta: {
      title: 'Python Course',
      description: 'Learn Python programming from basics to advanced concepts.'
    }
  },

  {
    path: '/courses/sql-course',
    name: 'SqlCourse',
    component: sql_course,
    meta: {
      title: 'SQL Course',
      description: 'Learn SQL programming and database fundamentals with a practical curriculum.'
    }
  },

  {
    path: '/courses/web-development-bootcamp',
    name: 'WebDevelopmentBootcampCourse',
    component: web_dev_bootcamp_course,
    meta: {
      title: 'Web Development Bootcamp',
      description: 'Build modern responsive websites with HTML, CSS, JavaScript, and practical projects.'
    }
  },

  {
    path: '/courses/numpy-course',
    name: 'NumpyCourse',
    component: () => import('../pages/courses_details_pages/numpy_course.vue'),
    meta: {
      title: 'NumPy Course',
      description: 'Learn NumPy for efficient numerical computing and data manipulation in Python.'
    }
  },

  {
    path: '/courses/:slug',
    name: 'ExploreCourse',
    component: ExploreCoursePage,
    meta: {
      title: 'Course Details',
      description: 'Explore course curriculum, outcomes, format and enrollment information at Educational Society.'
    }
  },

  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: ErrorPage,
    meta: { title: 'Not Found', description: 'The page you are looking for does not exist.' }
  },
]

const CheatSheetRoutes = [
  {
    path: '/cheatsheet',
    name: 'CheatSheet',
    component: CheatSheet,
    meta: {
      title: 'Cheat Sheet',
      description: 'Quick reference guides and cheat sheets for programming languages and tools.',
      hideChatbot: true
    }
  }
]

routes.push(...CheatSheetRoutes)

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
        return { top: 0 };
  },
});

/* 🔐 GLOBAL AUTH GUARD */
router.beforeEach((to, from, next) => {
    const { token, user } = getAuth();
  const userRole = normalizeRole(user?.role);
  const requiredRoles = Array.isArray(to.meta?.role)
    ? to.meta.role.map(normalizeRole)
    : [normalizeRole(to.meta?.role)];

    if (to.meta.requiresAuth) {

        // ❌ No token OR no user OR no role
    if (!token || !user || !userRole) {
            return next({
                path: to.meta.loginPath || "/login",
          query: {
            msg: "Please login to continue",
            redirect: to.fullPath
          }
            });
        }

        // ❌ Role mismatch
    if (requiredRoles[0] && !requiredRoles.includes(userRole)) {
            return next({
                path: to.meta.loginPath || "/login",
                query: { msg: "Access denied" }
            });
        }
    }

    next();
});

  router.onError(() => {
    router.push('/error');
  });

// Update document head meta after each navigation
router.afterEach((to) => {
  const slug = to.params.slug || to.path.split('/').filter(Boolean).pop()
  const course = to.path.startsWith('/courses/') ? getCourseBySlug(slug) : null
  const title = course?.title || to.meta?.title
  const description = course?.description || to.meta?.description
  const isUtilityPage = ['NotFound', 'ErrorPage'].includes(to.name)
  const breadcrumbs = to.path === '/' ? [] : [{ name: 'Courses', path: '/courses' }]
  if (course) breadcrumbs.push({ name: course.title, path: to.path })
  updateMeta({
    ...to.meta,
    robots: isUtilityPage || to.meta?.requiresAuth || ['/login', '/signup', '/forgot/password'].includes(to.path)
      ? 'noindex,nofollow'
      : to.meta?.robots,
    title,
    description,
    path: to.path,
    course,
    breadcrumbs: course ? breadcrumbs : undefined,
  })
});


export default router