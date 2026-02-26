from rest_framework import serializers
from .models import Genre, Movie

class GenreSerializer(serializers.ModelSerializer):
    class Meta:
        model = Genre
        fields = ['id', 'name']


class MovieSerializer(serializers.ModelSerializer):
    genre_name = serializers.CharField(source='genre.name', read_only=True)

    class Meta:
        model = Movie
        fields = ['id', 'title', 'description', 'rating', 'genre', 'genre_name', 'owner', 'created_at']
        read_only_fields = ['id', 'owner', 'created_at', 'genre_name']

    def validate_rating(self, value):
        if value < 1 or value > 10:
            raise serializers.ValidationError("Рейтинг должен быть от 1 до 10")
        return value