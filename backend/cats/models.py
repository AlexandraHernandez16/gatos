from django.db import models


class Cat(models.Model):
    GENDER_CHOICES = [
        ('M', 'Macho'),
        ('H', 'Hembra'),
    ]

    name = models.CharField(max_length=100, verbose_name='Nombre')
    breed = models.CharField(max_length=100, verbose_name='Raza')
    age = models.PositiveIntegerField(verbose_name='Edad (meses)')
    color = models.CharField(max_length=80, verbose_name='Color')
    weight = models.DecimalField(max_digits=5, decimal_places=2, verbose_name='Peso (kg)')
    gender = models.CharField(max_length=1, choices=GENDER_CHOICES, verbose_name='Género')
    description = models.TextField(blank=True, default='', verbose_name='Descripción')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'cats'
        ordering = ['-created_at']
        verbose_name = 'Gato'
        verbose_name_plural = 'Gatos'

    def __str__(self):
        return f'{self.name} ({self.breed})'
