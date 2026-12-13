<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class costumerContact extends Model
{
    use HasFactory;

    protected $fillable = [
        'uuid',
        'name',
        'surname',
        'email',
        'user_id',
        'phone',
        'company_name',
        'nif',
        'lead_type',
        'product_slug',
        'plan_slug',
        'billing_cycle',
        'message',
        'source_url',
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'utm_term',
        'utm_content',
        'gclid',
        'fbclid',
        'crm_sync_status',
        'crm_attempts',
        'crm_last_http_code',
        'crm_last_error',
        'crm_synced_at',
    ];

    protected $casts = [
        'crm_synced_at' => 'datetime',
        'crm_attempts' => 'integer',
        'crm_last_http_code' => 'integer',
    ];
}
