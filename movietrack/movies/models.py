from tabnanny import verbose

from django.db import models
from django.contrib.auth.models import User


# Create your models here.
class Genre(models.Model):
    name = models.CharField(max_length=100, verbose_name="Название жанра", unique=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Жанр"
        verbose_name_plural = "Жанры"
        ordering = ['name']

class Movie(models.Model):
    title = models.CharField(max_length=100, verbose_name="Название фильма")
    description = models.TextField(verbose_name="Описание фильма", blank=True)
    rating = models.IntegerField(verbose_name="Рейтинг", choices=[(i, i) for i in range(1,11)])
    genre = models.ForeignKey(Genre, on_delete=models.CASCADE, related_name='movies', verbose_name="Жанр")
    owner = models.ForeignKey(User,on_delete=models.CASCADE, related_name='movies', verbose_name="Владелец")
    created_at = models.DateTimeField(verbose_name="Дата добавления", auto_now_add=True)

    def __str__(self):
        return f"{self.title} ({self.rating}/10)"

    class Meta:
        verbose_name = "Фильм"
        verbose_name_plural = "Фильмы"
        ordering = ['-created_at']