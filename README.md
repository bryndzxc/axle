# Axle - Laravel + React Application

A modern web application built with Laravel 12 and React 18, using Vite with esbuild for fast development and hot module replacement.

## 🚀 Features

- **Laravel 12** - Robust PHP backend framework
- **React 18** - Modern frontend library with hooks
- **Vite 7** - Lightning-fast build tool with esbuild
- **Laravel Sanctum** - Session-based authentication
- **CSRF Protection** - Automatic token handling
- **Hot Module Replacement** - Instant development feedback
- **Tailwind CSS** - Utility-first CSS framework

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **PHP 8.2+** with extensions: `mbstring`, `xml`, `ctype`, `json`, `bcmath`, `fileinfo`, `tokenizer`
- **Composer** - PHP dependency manager
- **Node.js 18+** - JavaScript runtime
- **npm or yarn** - Package manager
- **MySQL/PostgreSQL** - Database (or SQLite for development)

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone <repository-url> axle
cd axle
```

### 2. Install PHP Dependencies

```bash
composer install
```

### 3. Install Node.js Dependencies

```bash
npm install
```

### 4. Environment Configuration

Copy the example environment file and configure it:

```bash
copy .env.example .env
```

Edit `.env` and set your database and application settings:

```env
APP_NAME=Axle
APP_ENV=local
APP_KEY=base64:your-app-key-here
APP_DEBUG=true
APP_URL=http://127.0.0.1:8000

# Database Configuration
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=axle
DB_USERNAME=your_username
DB_PASSWORD=your_password

# Session Configuration
SESSION_DRIVER=database
SESSION_DOMAIN=null

# Sanctum Configuration
SANCTUM_STATEFUL_DOMAINS=localhost:5173,localhost:5174,127.0.0.1:8000
```

### 5. Generate Application Key

```bash
php artisan key:generate
```

### 6. Run Database Migrations

```bash
php artisan migrate
```

### 7. Create Storage Link

```bash
php artisan storage:link
```

## 🏃‍♂️ Running the Application

### Development Mode

You need to run both the Laravel backend and the Vite frontend development server:

#### Terminal 1 - Laravel Backend
```bash
php artisan serve --host=127.0.0.1 --port=8000
```

#### Terminal 2 - Vite Frontend
```bash
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://127.0.0.1:8000

## 🏗️ Build Configuration

### Vite Configuration

This project uses Vite with esbuild for React compilation instead of the traditional React plugin. This provides:

- **Faster compilation** - esbuild is written in Go and extremely fast
- **No plugin conflicts** - Eliminates React plugin preamble detection errors
- **Hot reload** - Instant updates during development

Key configuration in `vite.config.js`:

```javascript
export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true,
        }),
    ],
    esbuild: {
        jsx: 'automatic',
        jsxDev: true,
    },
    optimizeDeps: {
        include: ['react', 'react-dom'],
    },
    server: {
        host: '127.0.0.1',
    },
});
```

### Why No React Plugin?

We eliminated `@vitejs/plugin-react` to avoid persistent preamble detection errors. Vite 7's built-in esbuild handles React JSX compilation natively, providing:

- Zero configuration hassle
- Faster build times
- Stable hot reload
- Automatic JSX transformation

## 🔐 Authentication

### Session-Based Authentication with Sanctum

The application uses Laravel Sanctum for session-based authentication:

#### Frontend Authentication Hook

```javascript
import { useAuth } from './hooks/useAuth';

function LoginComponent() {
    const { login, user, isLoading } = useAuth();
    
    const handleLogin = async (email, password) => {
        const result = await login(email, password);
        if (result.success) {
            // Login successful
        }
    };
}
```

#### CSRF Protection

CSRF tokens are handled automatically through axios interceptors:

- **Request Interceptor**: Automatically fetches CSRF cookies before requests
- **Response Interceptor**: Handles 419 errors by refreshing tokens and retrying
- **Automatic Retry**: Failed requests due to token mismatch are automatically retried

### API Routes

Authentication routes are available at:

- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/user` - Get current user
- `POST /api/auth/register` - User registration

## 📁 Project Structure

```
axle/
├── app/                    # Laravel application code
├── config/                 # Configuration files
├── database/              # Migrations and seeders
├── public/                # Public web directory
├── resources/
│   ├── css/               # Stylesheets
│   ├── js/                # React application
│   │   ├── components/    # React components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API services
│   │   └── app.jsx        # Main React application
│   └── views/             # Laravel Blade templates
├── routes/                # Route definitions
├── storage/               # File storage
├── package.json           # Node.js dependencies
├── vite.config.js         # Vite configuration
└── composer.json          # PHP dependencies
```

## 🔧 Development Tips

### 1. Hot Reload Issues

If hot reload stops working:

```bash
# Restart the Vite dev server
npm run dev
```

### 2. CSRF Token Issues

If you encounter CSRF token mismatches:

- Ensure both servers are running on the correct ports
- Check that `SESSION_DOMAIN` is set to `null` in `.env`
- Verify CORS configuration includes your frontend URL

### 3. Database Issues

Reset the database:

```bash
php artisan migrate:fresh
```

### 4. Clear Caches

Clear Laravel caches:

```bash
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear
```

## 🚀 Production Build

### Build Assets

```bash
npm run build
```

### Optimize Laravel

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Deploy

1. Upload files to your server
2. Run `composer install --optimize-autoloader --no-dev`
3. Run `npm run build`
4. Set proper file permissions
5. Configure your web server (Apache/Nginx)

## 🐛 Troubleshooting

### Common Issues

#### 1. React Plugin Errors
**Error**: "React plugin preamble detection failed"

**Solution**: This project doesn't use the React plugin. Use esbuild configuration instead.

#### 2. CSRF Token Mismatch
**Error**: "CSRF token mismatch"

**Solutions**:
- Ensure `SESSION_DOMAIN=null` in `.env`
- Check that both servers are running
- Verify CORS configuration

#### 3. Port Conflicts
**Error**: Port already in use

**Solutions**:
- Use different ports: `php artisan serve --port=8001`
- Check running processes: `netstat -ano | findstr :8000`

#### 4. Database Connection
**Error**: Database connection refused

**Solutions**:
- Check database credentials in `.env`
- Ensure database server is running
- Create the database if it doesn't exist

## 📚 Additional Resources

- [Laravel Documentation](https://laravel.com/docs)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Laravel Sanctum](https://laravel.com/docs/sanctum)
- [Tailwind CSS](https://tailwindcss.com)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `php artisan test`
5. Submit a pull request

## 📄 License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).

---

**Happy coding! 🎉**
