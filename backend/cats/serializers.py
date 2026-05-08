from rest_framework import serializers
from .models import Cat


class CatSerializer(serializers.ModelSerializer):
    gender_display = serializers.CharField(source='get_gender_display', read_only=True)

    class Meta:
        model = Cat
        fields = [
            'id',
            'name',
            'breed',
            'age',
            'color',
            'weight',
            'gender',
            'gender_display',
            'description',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'gender_display']
