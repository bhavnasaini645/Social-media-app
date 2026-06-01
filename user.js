from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    bio = models.TextField(blank=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"@{self.user.username}"

class Relationship(models.Model):          # ✅ Follow system
    follower = models.ForeignKey(User, on_delete=models.CASCADE, related_name='following')
    following = models.ForeignKey(User, on_delete=models.CASCADE, related_name='followers')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('follower', 'following')  # ✅ duplicate follow nahi hoga

    def __str__(self):
        return f"{self.follower.username} → {self.following.username}"
        from django.contrib.auth.models import User
from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Relationship
from .serializers import UserSerializer

class UserViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=True, methods=['post'])
    def follow(self, request, pk=None):
        target = self.get_object()
        if target == request.user:
            return Response({'error': 'Khud ko follow nahi kar sakte!'}, status=400)

        rel, created = Relationship.objects.get_or_create(
            follower=request.user,
            following=target
        )
        if not created:
            rel.delete()
            return Response({'status': 'unfollowed'})
        return Response({'status': 'followed'})