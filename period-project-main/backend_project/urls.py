from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    # =========================
    # Django Admin
    # =========================
    path("admin/", admin.site.urls),

    # =========================
    # JWT Authentication
    # =========================
    path(
        "api/auth/login/",
        TokenObtainPairView.as_view(),
        name="token_obtain_pair",
    ),
    path(
        "api/auth/refresh/",
        TokenRefreshView.as_view(),
        name="token_refresh",
    ),

    # =========================
    # Tracker App APIs
    # =========================
    path("api/", include("tracker.urls")),
]
