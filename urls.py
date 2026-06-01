from django.urls import path, include
from rest_framework.routers import DefaultRouter
from posts.views import PostViewSet      # ✅ add karo
from users.views import UserViewSet      # ✅ add karo

router = DefaultRouter()
router.register('posts', PostViewSet, basename='post')    # ✅ basename add karo
router.register('users', UserViewSet, basename='user')    # ✅ basename add karo

urlpatterns = [
    path('api/', include(router.urls)),
    path('api/auth/', include('rest_framework.urls')),
]