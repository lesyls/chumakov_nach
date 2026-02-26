from django.contrib import admin
from .models import Genre, Movie

# Register your models here.
@admin.register(Genre)
class GenreAdmin(admin.ModelAdmin):
    list_display = ('name',)
    search_fields = ('name',)

@admin.register(Movie)
class MovieAdmin(admin.ModelAdmin):
    list_display = ('title', 'rating', 'genre', 'owner', 'created_at')
    list_filter = ('genre', 'rating')
    search_fields = ('title', 'description')