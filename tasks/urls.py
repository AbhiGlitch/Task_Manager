from django.urls import path
from .views import task_list, task_delete, task_update


urlpatterns = [
    path('tasks/', task_list),
    path('tasks/<int:id>/', task_update),
    path('tasks/<int:id>/delete/', task_delete),
]