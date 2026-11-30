// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'app_database.dart';

// ignore_for_file: type=lint
class $UsersTable extends Users with TableInfo<$UsersTable, User> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $UsersTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _emailMeta = const VerificationMeta('email');
  @override
  late final GeneratedColumn<String> email = GeneratedColumn<String>(
      'email', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _phoneMeta = const VerificationMeta('phone');
  @override
  late final GeneratedColumn<String> phone = GeneratedColumn<String>(
      'phone', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _passwordHashMeta =
      const VerificationMeta('passwordHash');
  @override
  late final GeneratedColumn<String> passwordHash = GeneratedColumn<String>(
      'password_hash', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _fullNameMeta =
      const VerificationMeta('fullName');
  @override
  late final GeneratedColumn<String> fullName = GeneratedColumn<String>(
      'full_name', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _avatarUrlMeta =
      const VerificationMeta('avatarUrl');
  @override
  late final GeneratedColumn<String> avatarUrl = GeneratedColumn<String>(
      'avatar_url', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _isActiveMeta =
      const VerificationMeta('isActive');
  @override
  late final GeneratedColumn<bool> isActive = GeneratedColumn<bool>(
      'is_active', aliasedName, false,
      type: DriftSqlType.bool,
      requiredDuringInsert: false,
      defaultConstraints:
          GeneratedColumn.constraintIsAlways('CHECK ("is_active" IN (0, 1))'),
      defaultValue: const Constant(true));
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _updatedAtMeta =
      const VerificationMeta('updatedAt');
  @override
  late final GeneratedColumn<DateTime> updatedAt = GeneratedColumn<DateTime>(
      'updated_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        email,
        phone,
        passwordHash,
        fullName,
        avatarUrl,
        isActive,
        createdAt,
        updatedAt
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'users';
  @override
  VerificationContext validateIntegrity(Insertable<User> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('email')) {
      context.handle(
          _emailMeta, email.isAcceptableOrUnknown(data['email']!, _emailMeta));
    }
    if (data.containsKey('phone')) {
      context.handle(
          _phoneMeta, phone.isAcceptableOrUnknown(data['phone']!, _phoneMeta));
    }
    if (data.containsKey('password_hash')) {
      context.handle(
          _passwordHashMeta,
          passwordHash.isAcceptableOrUnknown(
              data['password_hash']!, _passwordHashMeta));
    }
    if (data.containsKey('full_name')) {
      context.handle(_fullNameMeta,
          fullName.isAcceptableOrUnknown(data['full_name']!, _fullNameMeta));
    } else if (isInserting) {
      context.missing(_fullNameMeta);
    }
    if (data.containsKey('avatar_url')) {
      context.handle(_avatarUrlMeta,
          avatarUrl.isAcceptableOrUnknown(data['avatar_url']!, _avatarUrlMeta));
    }
    if (data.containsKey('is_active')) {
      context.handle(_isActiveMeta,
          isActive.isAcceptableOrUnknown(data['is_active']!, _isActiveMeta));
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    if (data.containsKey('updated_at')) {
      context.handle(_updatedAtMeta,
          updatedAt.isAcceptableOrUnknown(data['updated_at']!, _updatedAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  User map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return User(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      email: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}email']),
      phone: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}phone']),
      passwordHash: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}password_hash']),
      fullName: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}full_name'])!,
      avatarUrl: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}avatar_url']),
      isActive: attachedDatabase.typeMapping
          .read(DriftSqlType.bool, data['${effectivePrefix}is_active'])!,
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
      updatedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}updated_at'])!,
    );
  }

  @override
  $UsersTable createAlias(String alias) {
    return $UsersTable(attachedDatabase, alias);
  }
}

class User extends DataClass implements Insertable<User> {
  final String id;
  final String? email;
  final String? phone;
  final String? passwordHash;
  final String fullName;
  final String? avatarUrl;
  final bool isActive;
  final DateTime createdAt;
  final DateTime updatedAt;
  const User(
      {required this.id,
      this.email,
      this.phone,
      this.passwordHash,
      required this.fullName,
      this.avatarUrl,
      required this.isActive,
      required this.createdAt,
      required this.updatedAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    if (!nullToAbsent || email != null) {
      map['email'] = Variable<String>(email);
    }
    if (!nullToAbsent || phone != null) {
      map['phone'] = Variable<String>(phone);
    }
    if (!nullToAbsent || passwordHash != null) {
      map['password_hash'] = Variable<String>(passwordHash);
    }
    map['full_name'] = Variable<String>(fullName);
    if (!nullToAbsent || avatarUrl != null) {
      map['avatar_url'] = Variable<String>(avatarUrl);
    }
    map['is_active'] = Variable<bool>(isActive);
    map['created_at'] = Variable<DateTime>(createdAt);
    map['updated_at'] = Variable<DateTime>(updatedAt);
    return map;
  }

  UsersCompanion toCompanion(bool nullToAbsent) {
    return UsersCompanion(
      id: Value(id),
      email:
          email == null && nullToAbsent ? const Value.absent() : Value(email),
      phone:
          phone == null && nullToAbsent ? const Value.absent() : Value(phone),
      passwordHash: passwordHash == null && nullToAbsent
          ? const Value.absent()
          : Value(passwordHash),
      fullName: Value(fullName),
      avatarUrl: avatarUrl == null && nullToAbsent
          ? const Value.absent()
          : Value(avatarUrl),
      isActive: Value(isActive),
      createdAt: Value(createdAt),
      updatedAt: Value(updatedAt),
    );
  }

  factory User.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return User(
      id: serializer.fromJson<String>(json['id']),
      email: serializer.fromJson<String?>(json['email']),
      phone: serializer.fromJson<String?>(json['phone']),
      passwordHash: serializer.fromJson<String?>(json['passwordHash']),
      fullName: serializer.fromJson<String>(json['fullName']),
      avatarUrl: serializer.fromJson<String?>(json['avatarUrl']),
      isActive: serializer.fromJson<bool>(json['isActive']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
      updatedAt: serializer.fromJson<DateTime>(json['updatedAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'email': serializer.toJson<String?>(email),
      'phone': serializer.toJson<String?>(phone),
      'passwordHash': serializer.toJson<String?>(passwordHash),
      'fullName': serializer.toJson<String>(fullName),
      'avatarUrl': serializer.toJson<String?>(avatarUrl),
      'isActive': serializer.toJson<bool>(isActive),
      'createdAt': serializer.toJson<DateTime>(createdAt),
      'updatedAt': serializer.toJson<DateTime>(updatedAt),
    };
  }

  User copyWith(
          {String? id,
          Value<String?> email = const Value.absent(),
          Value<String?> phone = const Value.absent(),
          Value<String?> passwordHash = const Value.absent(),
          String? fullName,
          Value<String?> avatarUrl = const Value.absent(),
          bool? isActive,
          DateTime? createdAt,
          DateTime? updatedAt}) =>
      User(
        id: id ?? this.id,
        email: email.present ? email.value : this.email,
        phone: phone.present ? phone.value : this.phone,
        passwordHash:
            passwordHash.present ? passwordHash.value : this.passwordHash,
        fullName: fullName ?? this.fullName,
        avatarUrl: avatarUrl.present ? avatarUrl.value : this.avatarUrl,
        isActive: isActive ?? this.isActive,
        createdAt: createdAt ?? this.createdAt,
        updatedAt: updatedAt ?? this.updatedAt,
      );
  User copyWithCompanion(UsersCompanion data) {
    return User(
      id: data.id.present ? data.id.value : this.id,
      email: data.email.present ? data.email.value : this.email,
      phone: data.phone.present ? data.phone.value : this.phone,
      passwordHash: data.passwordHash.present
          ? data.passwordHash.value
          : this.passwordHash,
      fullName: data.fullName.present ? data.fullName.value : this.fullName,
      avatarUrl: data.avatarUrl.present ? data.avatarUrl.value : this.avatarUrl,
      isActive: data.isActive.present ? data.isActive.value : this.isActive,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
      updatedAt: data.updatedAt.present ? data.updatedAt.value : this.updatedAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('User(')
          ..write('id: $id, ')
          ..write('email: $email, ')
          ..write('phone: $phone, ')
          ..write('passwordHash: $passwordHash, ')
          ..write('fullName: $fullName, ')
          ..write('avatarUrl: $avatarUrl, ')
          ..write('isActive: $isActive, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(id, email, phone, passwordHash, fullName,
      avatarUrl, isActive, createdAt, updatedAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is User &&
          other.id == this.id &&
          other.email == this.email &&
          other.phone == this.phone &&
          other.passwordHash == this.passwordHash &&
          other.fullName == this.fullName &&
          other.avatarUrl == this.avatarUrl &&
          other.isActive == this.isActive &&
          other.createdAt == this.createdAt &&
          other.updatedAt == this.updatedAt);
}

class UsersCompanion extends UpdateCompanion<User> {
  final Value<String> id;
  final Value<String?> email;
  final Value<String?> phone;
  final Value<String?> passwordHash;
  final Value<String> fullName;
  final Value<String?> avatarUrl;
  final Value<bool> isActive;
  final Value<DateTime> createdAt;
  final Value<DateTime> updatedAt;
  final Value<int> rowid;
  const UsersCompanion({
    this.id = const Value.absent(),
    this.email = const Value.absent(),
    this.phone = const Value.absent(),
    this.passwordHash = const Value.absent(),
    this.fullName = const Value.absent(),
    this.avatarUrl = const Value.absent(),
    this.isActive = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  UsersCompanion.insert({
    required String id,
    this.email = const Value.absent(),
    this.phone = const Value.absent(),
    this.passwordHash = const Value.absent(),
    required String fullName,
    this.avatarUrl = const Value.absent(),
    this.isActive = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        fullName = Value(fullName);
  static Insertable<User> custom({
    Expression<String>? id,
    Expression<String>? email,
    Expression<String>? phone,
    Expression<String>? passwordHash,
    Expression<String>? fullName,
    Expression<String>? avatarUrl,
    Expression<bool>? isActive,
    Expression<DateTime>? createdAt,
    Expression<DateTime>? updatedAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (email != null) 'email': email,
      if (phone != null) 'phone': phone,
      if (passwordHash != null) 'password_hash': passwordHash,
      if (fullName != null) 'full_name': fullName,
      if (avatarUrl != null) 'avatar_url': avatarUrl,
      if (isActive != null) 'is_active': isActive,
      if (createdAt != null) 'created_at': createdAt,
      if (updatedAt != null) 'updated_at': updatedAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  UsersCompanion copyWith(
      {Value<String>? id,
      Value<String?>? email,
      Value<String?>? phone,
      Value<String?>? passwordHash,
      Value<String>? fullName,
      Value<String?>? avatarUrl,
      Value<bool>? isActive,
      Value<DateTime>? createdAt,
      Value<DateTime>? updatedAt,
      Value<int>? rowid}) {
    return UsersCompanion(
      id: id ?? this.id,
      email: email ?? this.email,
      phone: phone ?? this.phone,
      passwordHash: passwordHash ?? this.passwordHash,
      fullName: fullName ?? this.fullName,
      avatarUrl: avatarUrl ?? this.avatarUrl,
      isActive: isActive ?? this.isActive,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (email.present) {
      map['email'] = Variable<String>(email.value);
    }
    if (phone.present) {
      map['phone'] = Variable<String>(phone.value);
    }
    if (passwordHash.present) {
      map['password_hash'] = Variable<String>(passwordHash.value);
    }
    if (fullName.present) {
      map['full_name'] = Variable<String>(fullName.value);
    }
    if (avatarUrl.present) {
      map['avatar_url'] = Variable<String>(avatarUrl.value);
    }
    if (isActive.present) {
      map['is_active'] = Variable<bool>(isActive.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (updatedAt.present) {
      map['updated_at'] = Variable<DateTime>(updatedAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('UsersCompanion(')
          ..write('id: $id, ')
          ..write('email: $email, ')
          ..write('phone: $phone, ')
          ..write('passwordHash: $passwordHash, ')
          ..write('fullName: $fullName, ')
          ..write('avatarUrl: $avatarUrl, ')
          ..write('isActive: $isActive, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $BusinessesTable extends Businesses
    with TableInfo<$BusinessesTable, BusinessesData> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $BusinessesTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _nameMeta = const VerificationMeta('name');
  @override
  late final GeneratedColumn<String> name = GeneratedColumn<String>(
      'name', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _slugMeta = const VerificationMeta('slug');
  @override
  late final GeneratedColumn<String> slug = GeneratedColumn<String>(
      'slug', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _descriptionMeta =
      const VerificationMeta('description');
  @override
  late final GeneratedColumn<String> description = GeneratedColumn<String>(
      'description', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _logoUrlMeta =
      const VerificationMeta('logoUrl');
  @override
  late final GeneratedColumn<String> logoUrl = GeneratedColumn<String>(
      'logo_url', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _coverUrlMeta =
      const VerificationMeta('coverUrl');
  @override
  late final GeneratedColumn<String> coverUrl = GeneratedColumn<String>(
      'cover_url', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _addressMeta =
      const VerificationMeta('address');
  @override
  late final GeneratedColumn<String> address = GeneratedColumn<String>(
      'address', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _latitudeMeta =
      const VerificationMeta('latitude');
  @override
  late final GeneratedColumn<double> latitude = GeneratedColumn<double>(
      'latitude', aliasedName, true,
      type: DriftSqlType.double, requiredDuringInsert: false);
  static const VerificationMeta _longitudeMeta =
      const VerificationMeta('longitude');
  @override
  late final GeneratedColumn<double> longitude = GeneratedColumn<double>(
      'longitude', aliasedName, true,
      type: DriftSqlType.double, requiredDuringInsert: false);
  static const VerificationMeta _phoneMeta = const VerificationMeta('phone');
  @override
  late final GeneratedColumn<String> phone = GeneratedColumn<String>(
      'phone', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _emailMeta = const VerificationMeta('email');
  @override
  late final GeneratedColumn<String> email = GeneratedColumn<String>(
      'email', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _websiteMeta =
      const VerificationMeta('website');
  @override
  late final GeneratedColumn<String> website = GeneratedColumn<String>(
      'website', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _timezoneMeta =
      const VerificationMeta('timezone');
  @override
  late final GeneratedColumn<String> timezone = GeneratedColumn<String>(
      'timezone', aliasedName, false,
      type: DriftSqlType.string,
      requiredDuringInsert: false,
      defaultValue: const Constant('America/Havana'));
  static const VerificationMeta _currencyListMeta =
      const VerificationMeta('currencyList');
  @override
  late final GeneratedColumn<String> currencyList = GeneratedColumn<String>(
      'currency_list', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _defaultTtlMinutesMeta =
      const VerificationMeta('defaultTtlMinutes');
  @override
  late final GeneratedColumn<int> defaultTtlMinutes = GeneratedColumn<int>(
      'default_ttl_minutes', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(120));
  static const VerificationMeta _guaranteeDaysMeta =
      const VerificationMeta('guaranteeDays');
  @override
  late final GeneratedColumn<int> guaranteeDays = GeneratedColumn<int>(
      'guarantee_days', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(7));
  static const VerificationMeta _catalogVisibilityMeta =
      const VerificationMeta('catalogVisibility');
  @override
  late final GeneratedColumn<String> catalogVisibility =
      GeneratedColumn<String>('catalog_visibility', aliasedName, false,
          type: DriftSqlType.string,
          requiredDuringInsert: false,
          defaultValue: const Constant('PUBLIC'));
  static const VerificationMeta _isActiveMeta =
      const VerificationMeta('isActive');
  @override
  late final GeneratedColumn<bool> isActive = GeneratedColumn<bool>(
      'is_active', aliasedName, false,
      type: DriftSqlType.bool,
      requiredDuringInsert: false,
      defaultConstraints:
          GeneratedColumn.constraintIsAlways('CHECK ("is_active" IN (0, 1))'),
      defaultValue: const Constant(true));
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _updatedAtMeta =
      const VerificationMeta('updatedAt');
  @override
  late final GeneratedColumn<DateTime> updatedAt = GeneratedColumn<DateTime>(
      'updated_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        name,
        slug,
        description,
        logoUrl,
        coverUrl,
        address,
        latitude,
        longitude,
        phone,
        email,
        website,
        timezone,
        currencyList,
        defaultTtlMinutes,
        guaranteeDays,
        catalogVisibility,
        isActive,
        createdAt,
        updatedAt
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'businesses';
  @override
  VerificationContext validateIntegrity(Insertable<BusinessesData> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('name')) {
      context.handle(
          _nameMeta, name.isAcceptableOrUnknown(data['name']!, _nameMeta));
    } else if (isInserting) {
      context.missing(_nameMeta);
    }
    if (data.containsKey('slug')) {
      context.handle(
          _slugMeta, slug.isAcceptableOrUnknown(data['slug']!, _slugMeta));
    } else if (isInserting) {
      context.missing(_slugMeta);
    }
    if (data.containsKey('description')) {
      context.handle(
          _descriptionMeta,
          description.isAcceptableOrUnknown(
              data['description']!, _descriptionMeta));
    }
    if (data.containsKey('logo_url')) {
      context.handle(_logoUrlMeta,
          logoUrl.isAcceptableOrUnknown(data['logo_url']!, _logoUrlMeta));
    }
    if (data.containsKey('cover_url')) {
      context.handle(_coverUrlMeta,
          coverUrl.isAcceptableOrUnknown(data['cover_url']!, _coverUrlMeta));
    }
    if (data.containsKey('address')) {
      context.handle(_addressMeta,
          address.isAcceptableOrUnknown(data['address']!, _addressMeta));
    }
    if (data.containsKey('latitude')) {
      context.handle(_latitudeMeta,
          latitude.isAcceptableOrUnknown(data['latitude']!, _latitudeMeta));
    }
    if (data.containsKey('longitude')) {
      context.handle(_longitudeMeta,
          longitude.isAcceptableOrUnknown(data['longitude']!, _longitudeMeta));
    }
    if (data.containsKey('phone')) {
      context.handle(
          _phoneMeta, phone.isAcceptableOrUnknown(data['phone']!, _phoneMeta));
    }
    if (data.containsKey('email')) {
      context.handle(
          _emailMeta, email.isAcceptableOrUnknown(data['email']!, _emailMeta));
    }
    if (data.containsKey('website')) {
      context.handle(_websiteMeta,
          website.isAcceptableOrUnknown(data['website']!, _websiteMeta));
    }
    if (data.containsKey('timezone')) {
      context.handle(_timezoneMeta,
          timezone.isAcceptableOrUnknown(data['timezone']!, _timezoneMeta));
    }
    if (data.containsKey('currency_list')) {
      context.handle(
          _currencyListMeta,
          currencyList.isAcceptableOrUnknown(
              data['currency_list']!, _currencyListMeta));
    } else if (isInserting) {
      context.missing(_currencyListMeta);
    }
    if (data.containsKey('default_ttl_minutes')) {
      context.handle(
          _defaultTtlMinutesMeta,
          defaultTtlMinutes.isAcceptableOrUnknown(
              data['default_ttl_minutes']!, _defaultTtlMinutesMeta));
    }
    if (data.containsKey('guarantee_days')) {
      context.handle(
          _guaranteeDaysMeta,
          guaranteeDays.isAcceptableOrUnknown(
              data['guarantee_days']!, _guaranteeDaysMeta));
    }
    if (data.containsKey('catalog_visibility')) {
      context.handle(
          _catalogVisibilityMeta,
          catalogVisibility.isAcceptableOrUnknown(
              data['catalog_visibility']!, _catalogVisibilityMeta));
    }
    if (data.containsKey('is_active')) {
      context.handle(_isActiveMeta,
          isActive.isAcceptableOrUnknown(data['is_active']!, _isActiveMeta));
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    if (data.containsKey('updated_at')) {
      context.handle(_updatedAtMeta,
          updatedAt.isAcceptableOrUnknown(data['updated_at']!, _updatedAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  BusinessesData map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return BusinessesData(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      name: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}name'])!,
      slug: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}slug'])!,
      description: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}description']),
      logoUrl: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}logo_url']),
      coverUrl: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}cover_url']),
      address: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}address']),
      latitude: attachedDatabase.typeMapping
          .read(DriftSqlType.double, data['${effectivePrefix}latitude']),
      longitude: attachedDatabase.typeMapping
          .read(DriftSqlType.double, data['${effectivePrefix}longitude']),
      phone: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}phone']),
      email: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}email']),
      website: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}website']),
      timezone: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}timezone'])!,
      currencyList: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}currency_list'])!,
      defaultTtlMinutes: attachedDatabase.typeMapping.read(
          DriftSqlType.int, data['${effectivePrefix}default_ttl_minutes'])!,
      guaranteeDays: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}guarantee_days'])!,
      catalogVisibility: attachedDatabase.typeMapping.read(
          DriftSqlType.string, data['${effectivePrefix}catalog_visibility'])!,
      isActive: attachedDatabase.typeMapping
          .read(DriftSqlType.bool, data['${effectivePrefix}is_active'])!,
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
      updatedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}updated_at'])!,
    );
  }

  @override
  $BusinessesTable createAlias(String alias) {
    return $BusinessesTable(attachedDatabase, alias);
  }
}

class BusinessesData extends DataClass implements Insertable<BusinessesData> {
  final String id;
  final String name;
  final String slug;
  final String? description;
  final String? logoUrl;
  final String? coverUrl;
  final String? address;
  final double? latitude;
  final double? longitude;
  final String? phone;
  final String? email;
  final String? website;
  final String timezone;
  final String currencyList;
  final int defaultTtlMinutes;
  final int guaranteeDays;
  final String catalogVisibility;
  final bool isActive;
  final DateTime createdAt;
  final DateTime updatedAt;
  const BusinessesData(
      {required this.id,
      required this.name,
      required this.slug,
      this.description,
      this.logoUrl,
      this.coverUrl,
      this.address,
      this.latitude,
      this.longitude,
      this.phone,
      this.email,
      this.website,
      required this.timezone,
      required this.currencyList,
      required this.defaultTtlMinutes,
      required this.guaranteeDays,
      required this.catalogVisibility,
      required this.isActive,
      required this.createdAt,
      required this.updatedAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['name'] = Variable<String>(name);
    map['slug'] = Variable<String>(slug);
    if (!nullToAbsent || description != null) {
      map['description'] = Variable<String>(description);
    }
    if (!nullToAbsent || logoUrl != null) {
      map['logo_url'] = Variable<String>(logoUrl);
    }
    if (!nullToAbsent || coverUrl != null) {
      map['cover_url'] = Variable<String>(coverUrl);
    }
    if (!nullToAbsent || address != null) {
      map['address'] = Variable<String>(address);
    }
    if (!nullToAbsent || latitude != null) {
      map['latitude'] = Variable<double>(latitude);
    }
    if (!nullToAbsent || longitude != null) {
      map['longitude'] = Variable<double>(longitude);
    }
    if (!nullToAbsent || phone != null) {
      map['phone'] = Variable<String>(phone);
    }
    if (!nullToAbsent || email != null) {
      map['email'] = Variable<String>(email);
    }
    if (!nullToAbsent || website != null) {
      map['website'] = Variable<String>(website);
    }
    map['timezone'] = Variable<String>(timezone);
    map['currency_list'] = Variable<String>(currencyList);
    map['default_ttl_minutes'] = Variable<int>(defaultTtlMinutes);
    map['guarantee_days'] = Variable<int>(guaranteeDays);
    map['catalog_visibility'] = Variable<String>(catalogVisibility);
    map['is_active'] = Variable<bool>(isActive);
    map['created_at'] = Variable<DateTime>(createdAt);
    map['updated_at'] = Variable<DateTime>(updatedAt);
    return map;
  }

  BusinessesCompanion toCompanion(bool nullToAbsent) {
    return BusinessesCompanion(
      id: Value(id),
      name: Value(name),
      slug: Value(slug),
      description: description == null && nullToAbsent
          ? const Value.absent()
          : Value(description),
      logoUrl: logoUrl == null && nullToAbsent
          ? const Value.absent()
          : Value(logoUrl),
      coverUrl: coverUrl == null && nullToAbsent
          ? const Value.absent()
          : Value(coverUrl),
      address: address == null && nullToAbsent
          ? const Value.absent()
          : Value(address),
      latitude: latitude == null && nullToAbsent
          ? const Value.absent()
          : Value(latitude),
      longitude: longitude == null && nullToAbsent
          ? const Value.absent()
          : Value(longitude),
      phone:
          phone == null && nullToAbsent ? const Value.absent() : Value(phone),
      email:
          email == null && nullToAbsent ? const Value.absent() : Value(email),
      website: website == null && nullToAbsent
          ? const Value.absent()
          : Value(website),
      timezone: Value(timezone),
      currencyList: Value(currencyList),
      defaultTtlMinutes: Value(defaultTtlMinutes),
      guaranteeDays: Value(guaranteeDays),
      catalogVisibility: Value(catalogVisibility),
      isActive: Value(isActive),
      createdAt: Value(createdAt),
      updatedAt: Value(updatedAt),
    );
  }

  factory BusinessesData.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return BusinessesData(
      id: serializer.fromJson<String>(json['id']),
      name: serializer.fromJson<String>(json['name']),
      slug: serializer.fromJson<String>(json['slug']),
      description: serializer.fromJson<String?>(json['description']),
      logoUrl: serializer.fromJson<String?>(json['logoUrl']),
      coverUrl: serializer.fromJson<String?>(json['coverUrl']),
      address: serializer.fromJson<String?>(json['address']),
      latitude: serializer.fromJson<double?>(json['latitude']),
      longitude: serializer.fromJson<double?>(json['longitude']),
      phone: serializer.fromJson<String?>(json['phone']),
      email: serializer.fromJson<String?>(json['email']),
      website: serializer.fromJson<String?>(json['website']),
      timezone: serializer.fromJson<String>(json['timezone']),
      currencyList: serializer.fromJson<String>(json['currencyList']),
      defaultTtlMinutes: serializer.fromJson<int>(json['defaultTtlMinutes']),
      guaranteeDays: serializer.fromJson<int>(json['guaranteeDays']),
      catalogVisibility: serializer.fromJson<String>(json['catalogVisibility']),
      isActive: serializer.fromJson<bool>(json['isActive']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
      updatedAt: serializer.fromJson<DateTime>(json['updatedAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'name': serializer.toJson<String>(name),
      'slug': serializer.toJson<String>(slug),
      'description': serializer.toJson<String?>(description),
      'logoUrl': serializer.toJson<String?>(logoUrl),
      'coverUrl': serializer.toJson<String?>(coverUrl),
      'address': serializer.toJson<String?>(address),
      'latitude': serializer.toJson<double?>(latitude),
      'longitude': serializer.toJson<double?>(longitude),
      'phone': serializer.toJson<String?>(phone),
      'email': serializer.toJson<String?>(email),
      'website': serializer.toJson<String?>(website),
      'timezone': serializer.toJson<String>(timezone),
      'currencyList': serializer.toJson<String>(currencyList),
      'defaultTtlMinutes': serializer.toJson<int>(defaultTtlMinutes),
      'guaranteeDays': serializer.toJson<int>(guaranteeDays),
      'catalogVisibility': serializer.toJson<String>(catalogVisibility),
      'isActive': serializer.toJson<bool>(isActive),
      'createdAt': serializer.toJson<DateTime>(createdAt),
      'updatedAt': serializer.toJson<DateTime>(updatedAt),
    };
  }

  BusinessesData copyWith(
          {String? id,
          String? name,
          String? slug,
          Value<String?> description = const Value.absent(),
          Value<String?> logoUrl = const Value.absent(),
          Value<String?> coverUrl = const Value.absent(),
          Value<String?> address = const Value.absent(),
          Value<double?> latitude = const Value.absent(),
          Value<double?> longitude = const Value.absent(),
          Value<String?> phone = const Value.absent(),
          Value<String?> email = const Value.absent(),
          Value<String?> website = const Value.absent(),
          String? timezone,
          String? currencyList,
          int? defaultTtlMinutes,
          int? guaranteeDays,
          String? catalogVisibility,
          bool? isActive,
          DateTime? createdAt,
          DateTime? updatedAt}) =>
      BusinessesData(
        id: id ?? this.id,
        name: name ?? this.name,
        slug: slug ?? this.slug,
        description: description.present ? description.value : this.description,
        logoUrl: logoUrl.present ? logoUrl.value : this.logoUrl,
        coverUrl: coverUrl.present ? coverUrl.value : this.coverUrl,
        address: address.present ? address.value : this.address,
        latitude: latitude.present ? latitude.value : this.latitude,
        longitude: longitude.present ? longitude.value : this.longitude,
        phone: phone.present ? phone.value : this.phone,
        email: email.present ? email.value : this.email,
        website: website.present ? website.value : this.website,
        timezone: timezone ?? this.timezone,
        currencyList: currencyList ?? this.currencyList,
        defaultTtlMinutes: defaultTtlMinutes ?? this.defaultTtlMinutes,
        guaranteeDays: guaranteeDays ?? this.guaranteeDays,
        catalogVisibility: catalogVisibility ?? this.catalogVisibility,
        isActive: isActive ?? this.isActive,
        createdAt: createdAt ?? this.createdAt,
        updatedAt: updatedAt ?? this.updatedAt,
      );
  BusinessesData copyWithCompanion(BusinessesCompanion data) {
    return BusinessesData(
      id: data.id.present ? data.id.value : this.id,
      name: data.name.present ? data.name.value : this.name,
      slug: data.slug.present ? data.slug.value : this.slug,
      description:
          data.description.present ? data.description.value : this.description,
      logoUrl: data.logoUrl.present ? data.logoUrl.value : this.logoUrl,
      coverUrl: data.coverUrl.present ? data.coverUrl.value : this.coverUrl,
      address: data.address.present ? data.address.value : this.address,
      latitude: data.latitude.present ? data.latitude.value : this.latitude,
      longitude: data.longitude.present ? data.longitude.value : this.longitude,
      phone: data.phone.present ? data.phone.value : this.phone,
      email: data.email.present ? data.email.value : this.email,
      website: data.website.present ? data.website.value : this.website,
      timezone: data.timezone.present ? data.timezone.value : this.timezone,
      currencyList: data.currencyList.present
          ? data.currencyList.value
          : this.currencyList,
      defaultTtlMinutes: data.defaultTtlMinutes.present
          ? data.defaultTtlMinutes.value
          : this.defaultTtlMinutes,
      guaranteeDays: data.guaranteeDays.present
          ? data.guaranteeDays.value
          : this.guaranteeDays,
      catalogVisibility: data.catalogVisibility.present
          ? data.catalogVisibility.value
          : this.catalogVisibility,
      isActive: data.isActive.present ? data.isActive.value : this.isActive,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
      updatedAt: data.updatedAt.present ? data.updatedAt.value : this.updatedAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('BusinessesData(')
          ..write('id: $id, ')
          ..write('name: $name, ')
          ..write('slug: $slug, ')
          ..write('description: $description, ')
          ..write('logoUrl: $logoUrl, ')
          ..write('coverUrl: $coverUrl, ')
          ..write('address: $address, ')
          ..write('latitude: $latitude, ')
          ..write('longitude: $longitude, ')
          ..write('phone: $phone, ')
          ..write('email: $email, ')
          ..write('website: $website, ')
          ..write('timezone: $timezone, ')
          ..write('currencyList: $currencyList, ')
          ..write('defaultTtlMinutes: $defaultTtlMinutes, ')
          ..write('guaranteeDays: $guaranteeDays, ')
          ..write('catalogVisibility: $catalogVisibility, ')
          ..write('isActive: $isActive, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(
      id,
      name,
      slug,
      description,
      logoUrl,
      coverUrl,
      address,
      latitude,
      longitude,
      phone,
      email,
      website,
      timezone,
      currencyList,
      defaultTtlMinutes,
      guaranteeDays,
      catalogVisibility,
      isActive,
      createdAt,
      updatedAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is BusinessesData &&
          other.id == this.id &&
          other.name == this.name &&
          other.slug == this.slug &&
          other.description == this.description &&
          other.logoUrl == this.logoUrl &&
          other.coverUrl == this.coverUrl &&
          other.address == this.address &&
          other.latitude == this.latitude &&
          other.longitude == this.longitude &&
          other.phone == this.phone &&
          other.email == this.email &&
          other.website == this.website &&
          other.timezone == this.timezone &&
          other.currencyList == this.currencyList &&
          other.defaultTtlMinutes == this.defaultTtlMinutes &&
          other.guaranteeDays == this.guaranteeDays &&
          other.catalogVisibility == this.catalogVisibility &&
          other.isActive == this.isActive &&
          other.createdAt == this.createdAt &&
          other.updatedAt == this.updatedAt);
}

class BusinessesCompanion extends UpdateCompanion<BusinessesData> {
  final Value<String> id;
  final Value<String> name;
  final Value<String> slug;
  final Value<String?> description;
  final Value<String?> logoUrl;
  final Value<String?> coverUrl;
  final Value<String?> address;
  final Value<double?> latitude;
  final Value<double?> longitude;
  final Value<String?> phone;
  final Value<String?> email;
  final Value<String?> website;
  final Value<String> timezone;
  final Value<String> currencyList;
  final Value<int> defaultTtlMinutes;
  final Value<int> guaranteeDays;
  final Value<String> catalogVisibility;
  final Value<bool> isActive;
  final Value<DateTime> createdAt;
  final Value<DateTime> updatedAt;
  final Value<int> rowid;
  const BusinessesCompanion({
    this.id = const Value.absent(),
    this.name = const Value.absent(),
    this.slug = const Value.absent(),
    this.description = const Value.absent(),
    this.logoUrl = const Value.absent(),
    this.coverUrl = const Value.absent(),
    this.address = const Value.absent(),
    this.latitude = const Value.absent(),
    this.longitude = const Value.absent(),
    this.phone = const Value.absent(),
    this.email = const Value.absent(),
    this.website = const Value.absent(),
    this.timezone = const Value.absent(),
    this.currencyList = const Value.absent(),
    this.defaultTtlMinutes = const Value.absent(),
    this.guaranteeDays = const Value.absent(),
    this.catalogVisibility = const Value.absent(),
    this.isActive = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  BusinessesCompanion.insert({
    required String id,
    required String name,
    required String slug,
    this.description = const Value.absent(),
    this.logoUrl = const Value.absent(),
    this.coverUrl = const Value.absent(),
    this.address = const Value.absent(),
    this.latitude = const Value.absent(),
    this.longitude = const Value.absent(),
    this.phone = const Value.absent(),
    this.email = const Value.absent(),
    this.website = const Value.absent(),
    this.timezone = const Value.absent(),
    required String currencyList,
    this.defaultTtlMinutes = const Value.absent(),
    this.guaranteeDays = const Value.absent(),
    this.catalogVisibility = const Value.absent(),
    this.isActive = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        name = Value(name),
        slug = Value(slug),
        currencyList = Value(currencyList);
  static Insertable<BusinessesData> custom({
    Expression<String>? id,
    Expression<String>? name,
    Expression<String>? slug,
    Expression<String>? description,
    Expression<String>? logoUrl,
    Expression<String>? coverUrl,
    Expression<String>? address,
    Expression<double>? latitude,
    Expression<double>? longitude,
    Expression<String>? phone,
    Expression<String>? email,
    Expression<String>? website,
    Expression<String>? timezone,
    Expression<String>? currencyList,
    Expression<int>? defaultTtlMinutes,
    Expression<int>? guaranteeDays,
    Expression<String>? catalogVisibility,
    Expression<bool>? isActive,
    Expression<DateTime>? createdAt,
    Expression<DateTime>? updatedAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (name != null) 'name': name,
      if (slug != null) 'slug': slug,
      if (description != null) 'description': description,
      if (logoUrl != null) 'logo_url': logoUrl,
      if (coverUrl != null) 'cover_url': coverUrl,
      if (address != null) 'address': address,
      if (latitude != null) 'latitude': latitude,
      if (longitude != null) 'longitude': longitude,
      if (phone != null) 'phone': phone,
      if (email != null) 'email': email,
      if (website != null) 'website': website,
      if (timezone != null) 'timezone': timezone,
      if (currencyList != null) 'currency_list': currencyList,
      if (defaultTtlMinutes != null) 'default_ttl_minutes': defaultTtlMinutes,
      if (guaranteeDays != null) 'guarantee_days': guaranteeDays,
      if (catalogVisibility != null) 'catalog_visibility': catalogVisibility,
      if (isActive != null) 'is_active': isActive,
      if (createdAt != null) 'created_at': createdAt,
      if (updatedAt != null) 'updated_at': updatedAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  BusinessesCompanion copyWith(
      {Value<String>? id,
      Value<String>? name,
      Value<String>? slug,
      Value<String?>? description,
      Value<String?>? logoUrl,
      Value<String?>? coverUrl,
      Value<String?>? address,
      Value<double?>? latitude,
      Value<double?>? longitude,
      Value<String?>? phone,
      Value<String?>? email,
      Value<String?>? website,
      Value<String>? timezone,
      Value<String>? currencyList,
      Value<int>? defaultTtlMinutes,
      Value<int>? guaranteeDays,
      Value<String>? catalogVisibility,
      Value<bool>? isActive,
      Value<DateTime>? createdAt,
      Value<DateTime>? updatedAt,
      Value<int>? rowid}) {
    return BusinessesCompanion(
      id: id ?? this.id,
      name: name ?? this.name,
      slug: slug ?? this.slug,
      description: description ?? this.description,
      logoUrl: logoUrl ?? this.logoUrl,
      coverUrl: coverUrl ?? this.coverUrl,
      address: address ?? this.address,
      latitude: latitude ?? this.latitude,
      longitude: longitude ?? this.longitude,
      phone: phone ?? this.phone,
      email: email ?? this.email,
      website: website ?? this.website,
      timezone: timezone ?? this.timezone,
      currencyList: currencyList ?? this.currencyList,
      defaultTtlMinutes: defaultTtlMinutes ?? this.defaultTtlMinutes,
      guaranteeDays: guaranteeDays ?? this.guaranteeDays,
      catalogVisibility: catalogVisibility ?? this.catalogVisibility,
      isActive: isActive ?? this.isActive,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (name.present) {
      map['name'] = Variable<String>(name.value);
    }
    if (slug.present) {
      map['slug'] = Variable<String>(slug.value);
    }
    if (description.present) {
      map['description'] = Variable<String>(description.value);
    }
    if (logoUrl.present) {
      map['logo_url'] = Variable<String>(logoUrl.value);
    }
    if (coverUrl.present) {
      map['cover_url'] = Variable<String>(coverUrl.value);
    }
    if (address.present) {
      map['address'] = Variable<String>(address.value);
    }
    if (latitude.present) {
      map['latitude'] = Variable<double>(latitude.value);
    }
    if (longitude.present) {
      map['longitude'] = Variable<double>(longitude.value);
    }
    if (phone.present) {
      map['phone'] = Variable<String>(phone.value);
    }
    if (email.present) {
      map['email'] = Variable<String>(email.value);
    }
    if (website.present) {
      map['website'] = Variable<String>(website.value);
    }
    if (timezone.present) {
      map['timezone'] = Variable<String>(timezone.value);
    }
    if (currencyList.present) {
      map['currency_list'] = Variable<String>(currencyList.value);
    }
    if (defaultTtlMinutes.present) {
      map['default_ttl_minutes'] = Variable<int>(defaultTtlMinutes.value);
    }
    if (guaranteeDays.present) {
      map['guarantee_days'] = Variable<int>(guaranteeDays.value);
    }
    if (catalogVisibility.present) {
      map['catalog_visibility'] = Variable<String>(catalogVisibility.value);
    }
    if (isActive.present) {
      map['is_active'] = Variable<bool>(isActive.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (updatedAt.present) {
      map['updated_at'] = Variable<DateTime>(updatedAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('BusinessesCompanion(')
          ..write('id: $id, ')
          ..write('name: $name, ')
          ..write('slug: $slug, ')
          ..write('description: $description, ')
          ..write('logoUrl: $logoUrl, ')
          ..write('coverUrl: $coverUrl, ')
          ..write('address: $address, ')
          ..write('latitude: $latitude, ')
          ..write('longitude: $longitude, ')
          ..write('phone: $phone, ')
          ..write('email: $email, ')
          ..write('website: $website, ')
          ..write('timezone: $timezone, ')
          ..write('currencyList: $currencyList, ')
          ..write('defaultTtlMinutes: $defaultTtlMinutes, ')
          ..write('guaranteeDays: $guaranteeDays, ')
          ..write('catalogVisibility: $catalogVisibility, ')
          ..write('isActive: $isActive, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $BusinessMembersTable extends BusinessMembers
    with TableInfo<$BusinessMembersTable, BusinessMember> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $BusinessMembersTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _businessIdMeta =
      const VerificationMeta('businessId');
  @override
  late final GeneratedColumn<String> businessId = GeneratedColumn<String>(
      'business_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _userIdMeta = const VerificationMeta('userId');
  @override
  late final GeneratedColumn<String> userId = GeneratedColumn<String>(
      'user_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _roleMeta = const VerificationMeta('role');
  @override
  late final GeneratedColumn<String> role = GeneratedColumn<String>(
      'role', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _statusMeta = const VerificationMeta('status');
  @override
  late final GeneratedColumn<String> status = GeneratedColumn<String>(
      'status', aliasedName, false,
      type: DriftSqlType.string,
      requiredDuringInsert: false,
      defaultValue: const Constant('ACTIVE'));
  static const VerificationMeta _invitedByMeta =
      const VerificationMeta('invitedBy');
  @override
  late final GeneratedColumn<String> invitedBy = GeneratedColumn<String>(
      'invited_by', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _joinedAtMeta =
      const VerificationMeta('joinedAt');
  @override
  late final GeneratedColumn<DateTime> joinedAt = GeneratedColumn<DateTime>(
      'joined_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _updatedAtMeta =
      const VerificationMeta('updatedAt');
  @override
  late final GeneratedColumn<DateTime> updatedAt = GeneratedColumn<DateTime>(
      'updated_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        businessId,
        userId,
        role,
        status,
        invitedBy,
        joinedAt,
        createdAt,
        updatedAt
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'business_members';
  @override
  VerificationContext validateIntegrity(Insertable<BusinessMember> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('business_id')) {
      context.handle(
          _businessIdMeta,
          businessId.isAcceptableOrUnknown(
              data['business_id']!, _businessIdMeta));
    } else if (isInserting) {
      context.missing(_businessIdMeta);
    }
    if (data.containsKey('user_id')) {
      context.handle(_userIdMeta,
          userId.isAcceptableOrUnknown(data['user_id']!, _userIdMeta));
    } else if (isInserting) {
      context.missing(_userIdMeta);
    }
    if (data.containsKey('role')) {
      context.handle(
          _roleMeta, role.isAcceptableOrUnknown(data['role']!, _roleMeta));
    } else if (isInserting) {
      context.missing(_roleMeta);
    }
    if (data.containsKey('status')) {
      context.handle(_statusMeta,
          status.isAcceptableOrUnknown(data['status']!, _statusMeta));
    }
    if (data.containsKey('invited_by')) {
      context.handle(_invitedByMeta,
          invitedBy.isAcceptableOrUnknown(data['invited_by']!, _invitedByMeta));
    }
    if (data.containsKey('joined_at')) {
      context.handle(_joinedAtMeta,
          joinedAt.isAcceptableOrUnknown(data['joined_at']!, _joinedAtMeta));
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    if (data.containsKey('updated_at')) {
      context.handle(_updatedAtMeta,
          updatedAt.isAcceptableOrUnknown(data['updated_at']!, _updatedAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  BusinessMember map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return BusinessMember(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      businessId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}business_id'])!,
      userId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}user_id'])!,
      role: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}role'])!,
      status: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}status'])!,
      invitedBy: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}invited_by']),
      joinedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}joined_at'])!,
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
      updatedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}updated_at'])!,
    );
  }

  @override
  $BusinessMembersTable createAlias(String alias) {
    return $BusinessMembersTable(attachedDatabase, alias);
  }
}

class BusinessMember extends DataClass implements Insertable<BusinessMember> {
  final String id;
  final String businessId;
  final String userId;
  final String role;
  final String status;
  final String? invitedBy;
  final DateTime joinedAt;
  final DateTime createdAt;
  final DateTime updatedAt;
  const BusinessMember(
      {required this.id,
      required this.businessId,
      required this.userId,
      required this.role,
      required this.status,
      this.invitedBy,
      required this.joinedAt,
      required this.createdAt,
      required this.updatedAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['business_id'] = Variable<String>(businessId);
    map['user_id'] = Variable<String>(userId);
    map['role'] = Variable<String>(role);
    map['status'] = Variable<String>(status);
    if (!nullToAbsent || invitedBy != null) {
      map['invited_by'] = Variable<String>(invitedBy);
    }
    map['joined_at'] = Variable<DateTime>(joinedAt);
    map['created_at'] = Variable<DateTime>(createdAt);
    map['updated_at'] = Variable<DateTime>(updatedAt);
    return map;
  }

  BusinessMembersCompanion toCompanion(bool nullToAbsent) {
    return BusinessMembersCompanion(
      id: Value(id),
      businessId: Value(businessId),
      userId: Value(userId),
      role: Value(role),
      status: Value(status),
      invitedBy: invitedBy == null && nullToAbsent
          ? const Value.absent()
          : Value(invitedBy),
      joinedAt: Value(joinedAt),
      createdAt: Value(createdAt),
      updatedAt: Value(updatedAt),
    );
  }

  factory BusinessMember.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return BusinessMember(
      id: serializer.fromJson<String>(json['id']),
      businessId: serializer.fromJson<String>(json['businessId']),
      userId: serializer.fromJson<String>(json['userId']),
      role: serializer.fromJson<String>(json['role']),
      status: serializer.fromJson<String>(json['status']),
      invitedBy: serializer.fromJson<String?>(json['invitedBy']),
      joinedAt: serializer.fromJson<DateTime>(json['joinedAt']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
      updatedAt: serializer.fromJson<DateTime>(json['updatedAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'businessId': serializer.toJson<String>(businessId),
      'userId': serializer.toJson<String>(userId),
      'role': serializer.toJson<String>(role),
      'status': serializer.toJson<String>(status),
      'invitedBy': serializer.toJson<String?>(invitedBy),
      'joinedAt': serializer.toJson<DateTime>(joinedAt),
      'createdAt': serializer.toJson<DateTime>(createdAt),
      'updatedAt': serializer.toJson<DateTime>(updatedAt),
    };
  }

  BusinessMember copyWith(
          {String? id,
          String? businessId,
          String? userId,
          String? role,
          String? status,
          Value<String?> invitedBy = const Value.absent(),
          DateTime? joinedAt,
          DateTime? createdAt,
          DateTime? updatedAt}) =>
      BusinessMember(
        id: id ?? this.id,
        businessId: businessId ?? this.businessId,
        userId: userId ?? this.userId,
        role: role ?? this.role,
        status: status ?? this.status,
        invitedBy: invitedBy.present ? invitedBy.value : this.invitedBy,
        joinedAt: joinedAt ?? this.joinedAt,
        createdAt: createdAt ?? this.createdAt,
        updatedAt: updatedAt ?? this.updatedAt,
      );
  BusinessMember copyWithCompanion(BusinessMembersCompanion data) {
    return BusinessMember(
      id: data.id.present ? data.id.value : this.id,
      businessId:
          data.businessId.present ? data.businessId.value : this.businessId,
      userId: data.userId.present ? data.userId.value : this.userId,
      role: data.role.present ? data.role.value : this.role,
      status: data.status.present ? data.status.value : this.status,
      invitedBy: data.invitedBy.present ? data.invitedBy.value : this.invitedBy,
      joinedAt: data.joinedAt.present ? data.joinedAt.value : this.joinedAt,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
      updatedAt: data.updatedAt.present ? data.updatedAt.value : this.updatedAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('BusinessMember(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('userId: $userId, ')
          ..write('role: $role, ')
          ..write('status: $status, ')
          ..write('invitedBy: $invitedBy, ')
          ..write('joinedAt: $joinedAt, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(id, businessId, userId, role, status,
      invitedBy, joinedAt, createdAt, updatedAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is BusinessMember &&
          other.id == this.id &&
          other.businessId == this.businessId &&
          other.userId == this.userId &&
          other.role == this.role &&
          other.status == this.status &&
          other.invitedBy == this.invitedBy &&
          other.joinedAt == this.joinedAt &&
          other.createdAt == this.createdAt &&
          other.updatedAt == this.updatedAt);
}

class BusinessMembersCompanion extends UpdateCompanion<BusinessMember> {
  final Value<String> id;
  final Value<String> businessId;
  final Value<String> userId;
  final Value<String> role;
  final Value<String> status;
  final Value<String?> invitedBy;
  final Value<DateTime> joinedAt;
  final Value<DateTime> createdAt;
  final Value<DateTime> updatedAt;
  final Value<int> rowid;
  const BusinessMembersCompanion({
    this.id = const Value.absent(),
    this.businessId = const Value.absent(),
    this.userId = const Value.absent(),
    this.role = const Value.absent(),
    this.status = const Value.absent(),
    this.invitedBy = const Value.absent(),
    this.joinedAt = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  BusinessMembersCompanion.insert({
    required String id,
    required String businessId,
    required String userId,
    required String role,
    this.status = const Value.absent(),
    this.invitedBy = const Value.absent(),
    this.joinedAt = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        businessId = Value(businessId),
        userId = Value(userId),
        role = Value(role);
  static Insertable<BusinessMember> custom({
    Expression<String>? id,
    Expression<String>? businessId,
    Expression<String>? userId,
    Expression<String>? role,
    Expression<String>? status,
    Expression<String>? invitedBy,
    Expression<DateTime>? joinedAt,
    Expression<DateTime>? createdAt,
    Expression<DateTime>? updatedAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (businessId != null) 'business_id': businessId,
      if (userId != null) 'user_id': userId,
      if (role != null) 'role': role,
      if (status != null) 'status': status,
      if (invitedBy != null) 'invited_by': invitedBy,
      if (joinedAt != null) 'joined_at': joinedAt,
      if (createdAt != null) 'created_at': createdAt,
      if (updatedAt != null) 'updated_at': updatedAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  BusinessMembersCompanion copyWith(
      {Value<String>? id,
      Value<String>? businessId,
      Value<String>? userId,
      Value<String>? role,
      Value<String>? status,
      Value<String?>? invitedBy,
      Value<DateTime>? joinedAt,
      Value<DateTime>? createdAt,
      Value<DateTime>? updatedAt,
      Value<int>? rowid}) {
    return BusinessMembersCompanion(
      id: id ?? this.id,
      businessId: businessId ?? this.businessId,
      userId: userId ?? this.userId,
      role: role ?? this.role,
      status: status ?? this.status,
      invitedBy: invitedBy ?? this.invitedBy,
      joinedAt: joinedAt ?? this.joinedAt,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (businessId.present) {
      map['business_id'] = Variable<String>(businessId.value);
    }
    if (userId.present) {
      map['user_id'] = Variable<String>(userId.value);
    }
    if (role.present) {
      map['role'] = Variable<String>(role.value);
    }
    if (status.present) {
      map['status'] = Variable<String>(status.value);
    }
    if (invitedBy.present) {
      map['invited_by'] = Variable<String>(invitedBy.value);
    }
    if (joinedAt.present) {
      map['joined_at'] = Variable<DateTime>(joinedAt.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (updatedAt.present) {
      map['updated_at'] = Variable<DateTime>(updatedAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('BusinessMembersCompanion(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('userId: $userId, ')
          ..write('role: $role, ')
          ..write('status: $status, ')
          ..write('invitedBy: $invitedBy, ')
          ..write('joinedAt: $joinedAt, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $ItemsTable extends Items with TableInfo<$ItemsTable, Item> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $ItemsTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _businessIdMeta =
      const VerificationMeta('businessId');
  @override
  late final GeneratedColumn<String> businessId = GeneratedColumn<String>(
      'business_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _typeMeta = const VerificationMeta('type');
  @override
  late final GeneratedColumn<String> type = GeneratedColumn<String>(
      'type', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _nameMeta = const VerificationMeta('name');
  @override
  late final GeneratedColumn<String> name = GeneratedColumn<String>(
      'name', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _descriptionMeta =
      const VerificationMeta('description');
  @override
  late final GeneratedColumn<String> description = GeneratedColumn<String>(
      'description', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _basePriceMeta =
      const VerificationMeta('basePrice');
  @override
  late final GeneratedColumn<int> basePrice = GeneratedColumn<int>(
      'base_price', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);
  static const VerificationMeta _currencyMeta =
      const VerificationMeta('currency');
  @override
  late final GeneratedColumn<String> currency = GeneratedColumn<String>(
      'currency', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _stockQuantityMeta =
      const VerificationMeta('stockQuantity');
  @override
  late final GeneratedColumn<int> stockQuantity = GeneratedColumn<int>(
      'stock_quantity', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));
  static const VerificationMeta _reservedQuantityMeta =
      const VerificationMeta('reservedQuantity');
  @override
  late final GeneratedColumn<int> reservedQuantity = GeneratedColumn<int>(
      'reserved_quantity', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));
  static const VerificationMeta _ttlMinutesMeta =
      const VerificationMeta('ttlMinutes');
  @override
  late final GeneratedColumn<int> ttlMinutes = GeneratedColumn<int>(
      'ttl_minutes', aliasedName, true,
      type: DriftSqlType.int, requiredDuringInsert: false);
  static const VerificationMeta _visibilityMeta =
      const VerificationMeta('visibility');
  @override
  late final GeneratedColumn<String> visibility = GeneratedColumn<String>(
      'visibility', aliasedName, false,
      type: DriftSqlType.string,
      requiredDuringInsert: false,
      defaultValue: const Constant('PUBLIC'));
  static const VerificationMeta _requiresApprovalMeta =
      const VerificationMeta('requiresApproval');
  @override
  late final GeneratedColumn<bool> requiresApproval = GeneratedColumn<bool>(
      'requires_approval', aliasedName, false,
      type: DriftSqlType.bool,
      requiredDuringInsert: false,
      defaultConstraints: GeneratedColumn.constraintIsAlways(
          'CHECK ("requires_approval" IN (0, 1))'),
      defaultValue: const Constant(false));
  static const VerificationMeta _isActiveMeta =
      const VerificationMeta('isActive');
  @override
  late final GeneratedColumn<bool> isActive = GeneratedColumn<bool>(
      'is_active', aliasedName, false,
      type: DriftSqlType.bool,
      requiredDuringInsert: false,
      defaultConstraints:
          GeneratedColumn.constraintIsAlways('CHECK ("is_active" IN (0, 1))'),
      defaultValue: const Constant(true));
  static const VerificationMeta _sortOrderMeta =
      const VerificationMeta('sortOrder');
  @override
  late final GeneratedColumn<int> sortOrder = GeneratedColumn<int>(
      'sort_order', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));
  static const VerificationMeta _detailsMeta =
      const VerificationMeta('details');
  @override
  late final GeneratedColumn<String> details = GeneratedColumn<String>(
      'details', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _marketingImagesMeta =
      const VerificationMeta('marketingImages');
  @override
  late final GeneratedColumn<String> marketingImages = GeneratedColumn<String>(
      'marketing_images', aliasedName, false,
      type: DriftSqlType.string,
      requiredDuringInsert: false,
      defaultValue: const Constant('[]'));
  static const VerificationMeta _marketingPdfUrlMeta =
      const VerificationMeta('marketingPdfUrl');
  @override
  late final GeneratedColumn<String> marketingPdfUrl = GeneratedColumn<String>(
      'marketing_pdf_url', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _marketingCopyMeta =
      const VerificationMeta('marketingCopy');
  @override
  late final GeneratedColumn<String> marketingCopy = GeneratedColumn<String>(
      'marketing_copy', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _referralCodeMeta =
      const VerificationMeta('referralCode');
  @override
  late final GeneratedColumn<String> referralCode = GeneratedColumn<String>(
      'referral_code', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        businessId,
        type,
        name,
        description,
        basePrice,
        currency,
        stockQuantity,
        reservedQuantity,
        ttlMinutes,
        visibility,
        requiresApproval,
        isActive,
        sortOrder,
        details,
        marketingImages,
        marketingPdfUrl,
        marketingCopy,
        referralCode
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'items';
  @override
  VerificationContext validateIntegrity(Insertable<Item> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('business_id')) {
      context.handle(
          _businessIdMeta,
          businessId.isAcceptableOrUnknown(
              data['business_id']!, _businessIdMeta));
    } else if (isInserting) {
      context.missing(_businessIdMeta);
    }
    if (data.containsKey('type')) {
      context.handle(
          _typeMeta, type.isAcceptableOrUnknown(data['type']!, _typeMeta));
    } else if (isInserting) {
      context.missing(_typeMeta);
    }
    if (data.containsKey('name')) {
      context.handle(
          _nameMeta, name.isAcceptableOrUnknown(data['name']!, _nameMeta));
    } else if (isInserting) {
      context.missing(_nameMeta);
    }
    if (data.containsKey('description')) {
      context.handle(
          _descriptionMeta,
          description.isAcceptableOrUnknown(
              data['description']!, _descriptionMeta));
    }
    if (data.containsKey('base_price')) {
      context.handle(_basePriceMeta,
          basePrice.isAcceptableOrUnknown(data['base_price']!, _basePriceMeta));
    } else if (isInserting) {
      context.missing(_basePriceMeta);
    }
    if (data.containsKey('currency')) {
      context.handle(_currencyMeta,
          currency.isAcceptableOrUnknown(data['currency']!, _currencyMeta));
    } else if (isInserting) {
      context.missing(_currencyMeta);
    }
    if (data.containsKey('stock_quantity')) {
      context.handle(
          _stockQuantityMeta,
          stockQuantity.isAcceptableOrUnknown(
              data['stock_quantity']!, _stockQuantityMeta));
    }
    if (data.containsKey('reserved_quantity')) {
      context.handle(
          _reservedQuantityMeta,
          reservedQuantity.isAcceptableOrUnknown(
              data['reserved_quantity']!, _reservedQuantityMeta));
    }
    if (data.containsKey('ttl_minutes')) {
      context.handle(
          _ttlMinutesMeta,
          ttlMinutes.isAcceptableOrUnknown(
              data['ttl_minutes']!, _ttlMinutesMeta));
    }
    if (data.containsKey('visibility')) {
      context.handle(
          _visibilityMeta,
          visibility.isAcceptableOrUnknown(
              data['visibility']!, _visibilityMeta));
    }
    if (data.containsKey('requires_approval')) {
      context.handle(
          _requiresApprovalMeta,
          requiresApproval.isAcceptableOrUnknown(
              data['requires_approval']!, _requiresApprovalMeta));
    }
    if (data.containsKey('is_active')) {
      context.handle(_isActiveMeta,
          isActive.isAcceptableOrUnknown(data['is_active']!, _isActiveMeta));
    }
    if (data.containsKey('sort_order')) {
      context.handle(_sortOrderMeta,
          sortOrder.isAcceptableOrUnknown(data['sort_order']!, _sortOrderMeta));
    }
    if (data.containsKey('details')) {
      context.handle(_detailsMeta,
          details.isAcceptableOrUnknown(data['details']!, _detailsMeta));
    } else if (isInserting) {
      context.missing(_detailsMeta);
    }
    if (data.containsKey('marketing_images')) {
      context.handle(
          _marketingImagesMeta,
          marketingImages.isAcceptableOrUnknown(
              data['marketing_images']!, _marketingImagesMeta));
    }
    if (data.containsKey('marketing_pdf_url')) {
      context.handle(
          _marketingPdfUrlMeta,
          marketingPdfUrl.isAcceptableOrUnknown(
              data['marketing_pdf_url']!, _marketingPdfUrlMeta));
    }
    if (data.containsKey('marketing_copy')) {
      context.handle(
          _marketingCopyMeta,
          marketingCopy.isAcceptableOrUnknown(
              data['marketing_copy']!, _marketingCopyMeta));
    }
    if (data.containsKey('referral_code')) {
      context.handle(
          _referralCodeMeta,
          referralCode.isAcceptableOrUnknown(
              data['referral_code']!, _referralCodeMeta));
    } else if (isInserting) {
      context.missing(_referralCodeMeta);
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  Item map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return Item(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      businessId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}business_id'])!,
      type: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}type'])!,
      name: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}name'])!,
      description: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}description']),
      basePrice: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}base_price'])!,
      currency: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}currency'])!,
      stockQuantity: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}stock_quantity'])!,
      reservedQuantity: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}reserved_quantity'])!,
      ttlMinutes: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}ttl_minutes']),
      visibility: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}visibility'])!,
      requiresApproval: attachedDatabase.typeMapping.read(
          DriftSqlType.bool, data['${effectivePrefix}requires_approval'])!,
      isActive: attachedDatabase.typeMapping
          .read(DriftSqlType.bool, data['${effectivePrefix}is_active'])!,
      sortOrder: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}sort_order'])!,
      details: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}details'])!,
      marketingImages: attachedDatabase.typeMapping.read(
          DriftSqlType.string, data['${effectivePrefix}marketing_images'])!,
      marketingPdfUrl: attachedDatabase.typeMapping.read(
          DriftSqlType.string, data['${effectivePrefix}marketing_pdf_url']),
      marketingCopy: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}marketing_copy']),
      referralCode: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}referral_code'])!,
    );
  }

  @override
  $ItemsTable createAlias(String alias) {
    return $ItemsTable(attachedDatabase, alias);
  }
}

class Item extends DataClass implements Insertable<Item> {
  final String id;
  final String businessId;
  final String type;
  final String name;
  final String? description;
  final int basePrice;
  final String currency;
  final int stockQuantity;
  final int reservedQuantity;
  final int? ttlMinutes;
  final String visibility;
  final bool requiresApproval;
  final bool isActive;
  final int sortOrder;
  final String details;
  final String marketingImages;
  final String? marketingPdfUrl;
  final String? marketingCopy;
  final String referralCode;
  const Item(
      {required this.id,
      required this.businessId,
      required this.type,
      required this.name,
      this.description,
      required this.basePrice,
      required this.currency,
      required this.stockQuantity,
      required this.reservedQuantity,
      this.ttlMinutes,
      required this.visibility,
      required this.requiresApproval,
      required this.isActive,
      required this.sortOrder,
      required this.details,
      required this.marketingImages,
      this.marketingPdfUrl,
      this.marketingCopy,
      required this.referralCode});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['business_id'] = Variable<String>(businessId);
    map['type'] = Variable<String>(type);
    map['name'] = Variable<String>(name);
    if (!nullToAbsent || description != null) {
      map['description'] = Variable<String>(description);
    }
    map['base_price'] = Variable<int>(basePrice);
    map['currency'] = Variable<String>(currency);
    map['stock_quantity'] = Variable<int>(stockQuantity);
    map['reserved_quantity'] = Variable<int>(reservedQuantity);
    if (!nullToAbsent || ttlMinutes != null) {
      map['ttl_minutes'] = Variable<int>(ttlMinutes);
    }
    map['visibility'] = Variable<String>(visibility);
    map['requires_approval'] = Variable<bool>(requiresApproval);
    map['is_active'] = Variable<bool>(isActive);
    map['sort_order'] = Variable<int>(sortOrder);
    map['details'] = Variable<String>(details);
    map['marketing_images'] = Variable<String>(marketingImages);
    if (!nullToAbsent || marketingPdfUrl != null) {
      map['marketing_pdf_url'] = Variable<String>(marketingPdfUrl);
    }
    if (!nullToAbsent || marketingCopy != null) {
      map['marketing_copy'] = Variable<String>(marketingCopy);
    }
    map['referral_code'] = Variable<String>(referralCode);
    return map;
  }

  ItemsCompanion toCompanion(bool nullToAbsent) {
    return ItemsCompanion(
      id: Value(id),
      businessId: Value(businessId),
      type: Value(type),
      name: Value(name),
      description: description == null && nullToAbsent
          ? const Value.absent()
          : Value(description),
      basePrice: Value(basePrice),
      currency: Value(currency),
      stockQuantity: Value(stockQuantity),
      reservedQuantity: Value(reservedQuantity),
      ttlMinutes: ttlMinutes == null && nullToAbsent
          ? const Value.absent()
          : Value(ttlMinutes),
      visibility: Value(visibility),
      requiresApproval: Value(requiresApproval),
      isActive: Value(isActive),
      sortOrder: Value(sortOrder),
      details: Value(details),
      marketingImages: Value(marketingImages),
      marketingPdfUrl: marketingPdfUrl == null && nullToAbsent
          ? const Value.absent()
          : Value(marketingPdfUrl),
      marketingCopy: marketingCopy == null && nullToAbsent
          ? const Value.absent()
          : Value(marketingCopy),
      referralCode: Value(referralCode),
    );
  }

  factory Item.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return Item(
      id: serializer.fromJson<String>(json['id']),
      businessId: serializer.fromJson<String>(json['businessId']),
      type: serializer.fromJson<String>(json['type']),
      name: serializer.fromJson<String>(json['name']),
      description: serializer.fromJson<String?>(json['description']),
      basePrice: serializer.fromJson<int>(json['basePrice']),
      currency: serializer.fromJson<String>(json['currency']),
      stockQuantity: serializer.fromJson<int>(json['stockQuantity']),
      reservedQuantity: serializer.fromJson<int>(json['reservedQuantity']),
      ttlMinutes: serializer.fromJson<int?>(json['ttlMinutes']),
      visibility: serializer.fromJson<String>(json['visibility']),
      requiresApproval: serializer.fromJson<bool>(json['requiresApproval']),
      isActive: serializer.fromJson<bool>(json['isActive']),
      sortOrder: serializer.fromJson<int>(json['sortOrder']),
      details: serializer.fromJson<String>(json['details']),
      marketingImages: serializer.fromJson<String>(json['marketingImages']),
      marketingPdfUrl: serializer.fromJson<String?>(json['marketingPdfUrl']),
      marketingCopy: serializer.fromJson<String?>(json['marketingCopy']),
      referralCode: serializer.fromJson<String>(json['referralCode']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'businessId': serializer.toJson<String>(businessId),
      'type': serializer.toJson<String>(type),
      'name': serializer.toJson<String>(name),
      'description': serializer.toJson<String?>(description),
      'basePrice': serializer.toJson<int>(basePrice),
      'currency': serializer.toJson<String>(currency),
      'stockQuantity': serializer.toJson<int>(stockQuantity),
      'reservedQuantity': serializer.toJson<int>(reservedQuantity),
      'ttlMinutes': serializer.toJson<int?>(ttlMinutes),
      'visibility': serializer.toJson<String>(visibility),
      'requiresApproval': serializer.toJson<bool>(requiresApproval),
      'isActive': serializer.toJson<bool>(isActive),
      'sortOrder': serializer.toJson<int>(sortOrder),
      'details': serializer.toJson<String>(details),
      'marketingImages': serializer.toJson<String>(marketingImages),
      'marketingPdfUrl': serializer.toJson<String?>(marketingPdfUrl),
      'marketingCopy': serializer.toJson<String?>(marketingCopy),
      'referralCode': serializer.toJson<String>(referralCode),
    };
  }

  Item copyWith(
          {String? id,
          String? businessId,
          String? type,
          String? name,
          Value<String?> description = const Value.absent(),
          int? basePrice,
          String? currency,
          int? stockQuantity,
          int? reservedQuantity,
          Value<int?> ttlMinutes = const Value.absent(),
          String? visibility,
          bool? requiresApproval,
          bool? isActive,
          int? sortOrder,
          String? details,
          String? marketingImages,
          Value<String?> marketingPdfUrl = const Value.absent(),
          Value<String?> marketingCopy = const Value.absent(),
          String? referralCode}) =>
      Item(
        id: id ?? this.id,
        businessId: businessId ?? this.businessId,
        type: type ?? this.type,
        name: name ?? this.name,
        description: description.present ? description.value : this.description,
        basePrice: basePrice ?? this.basePrice,
        currency: currency ?? this.currency,
        stockQuantity: stockQuantity ?? this.stockQuantity,
        reservedQuantity: reservedQuantity ?? this.reservedQuantity,
        ttlMinutes: ttlMinutes.present ? ttlMinutes.value : this.ttlMinutes,
        visibility: visibility ?? this.visibility,
        requiresApproval: requiresApproval ?? this.requiresApproval,
        isActive: isActive ?? this.isActive,
        sortOrder: sortOrder ?? this.sortOrder,
        details: details ?? this.details,
        marketingImages: marketingImages ?? this.marketingImages,
        marketingPdfUrl: marketingPdfUrl.present
            ? marketingPdfUrl.value
            : this.marketingPdfUrl,
        marketingCopy:
            marketingCopy.present ? marketingCopy.value : this.marketingCopy,
        referralCode: referralCode ?? this.referralCode,
      );
  Item copyWithCompanion(ItemsCompanion data) {
    return Item(
      id: data.id.present ? data.id.value : this.id,
      businessId:
          data.businessId.present ? data.businessId.value : this.businessId,
      type: data.type.present ? data.type.value : this.type,
      name: data.name.present ? data.name.value : this.name,
      description:
          data.description.present ? data.description.value : this.description,
      basePrice: data.basePrice.present ? data.basePrice.value : this.basePrice,
      currency: data.currency.present ? data.currency.value : this.currency,
      stockQuantity: data.stockQuantity.present
          ? data.stockQuantity.value
          : this.stockQuantity,
      reservedQuantity: data.reservedQuantity.present
          ? data.reservedQuantity.value
          : this.reservedQuantity,
      ttlMinutes:
          data.ttlMinutes.present ? data.ttlMinutes.value : this.ttlMinutes,
      visibility:
          data.visibility.present ? data.visibility.value : this.visibility,
      requiresApproval: data.requiresApproval.present
          ? data.requiresApproval.value
          : this.requiresApproval,
      isActive: data.isActive.present ? data.isActive.value : this.isActive,
      sortOrder: data.sortOrder.present ? data.sortOrder.value : this.sortOrder,
      details: data.details.present ? data.details.value : this.details,
      marketingImages: data.marketingImages.present
          ? data.marketingImages.value
          : this.marketingImages,
      marketingPdfUrl: data.marketingPdfUrl.present
          ? data.marketingPdfUrl.value
          : this.marketingPdfUrl,
      marketingCopy: data.marketingCopy.present
          ? data.marketingCopy.value
          : this.marketingCopy,
      referralCode: data.referralCode.present
          ? data.referralCode.value
          : this.referralCode,
    );
  }

  @override
  String toString() {
    return (StringBuffer('Item(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('type: $type, ')
          ..write('name: $name, ')
          ..write('description: $description, ')
          ..write('basePrice: $basePrice, ')
          ..write('currency: $currency, ')
          ..write('stockQuantity: $stockQuantity, ')
          ..write('reservedQuantity: $reservedQuantity, ')
          ..write('ttlMinutes: $ttlMinutes, ')
          ..write('visibility: $visibility, ')
          ..write('requiresApproval: $requiresApproval, ')
          ..write('isActive: $isActive, ')
          ..write('sortOrder: $sortOrder, ')
          ..write('details: $details, ')
          ..write('marketingImages: $marketingImages, ')
          ..write('marketingPdfUrl: $marketingPdfUrl, ')
          ..write('marketingCopy: $marketingCopy, ')
          ..write('referralCode: $referralCode')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(
      id,
      businessId,
      type,
      name,
      description,
      basePrice,
      currency,
      stockQuantity,
      reservedQuantity,
      ttlMinutes,
      visibility,
      requiresApproval,
      isActive,
      sortOrder,
      details,
      marketingImages,
      marketingPdfUrl,
      marketingCopy,
      referralCode);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is Item &&
          other.id == this.id &&
          other.businessId == this.businessId &&
          other.type == this.type &&
          other.name == this.name &&
          other.description == this.description &&
          other.basePrice == this.basePrice &&
          other.currency == this.currency &&
          other.stockQuantity == this.stockQuantity &&
          other.reservedQuantity == this.reservedQuantity &&
          other.ttlMinutes == this.ttlMinutes &&
          other.visibility == this.visibility &&
          other.requiresApproval == this.requiresApproval &&
          other.isActive == this.isActive &&
          other.sortOrder == this.sortOrder &&
          other.details == this.details &&
          other.marketingImages == this.marketingImages &&
          other.marketingPdfUrl == this.marketingPdfUrl &&
          other.marketingCopy == this.marketingCopy &&
          other.referralCode == this.referralCode);
}

class ItemsCompanion extends UpdateCompanion<Item> {
  final Value<String> id;
  final Value<String> businessId;
  final Value<String> type;
  final Value<String> name;
  final Value<String?> description;
  final Value<int> basePrice;
  final Value<String> currency;
  final Value<int> stockQuantity;
  final Value<int> reservedQuantity;
  final Value<int?> ttlMinutes;
  final Value<String> visibility;
  final Value<bool> requiresApproval;
  final Value<bool> isActive;
  final Value<int> sortOrder;
  final Value<String> details;
  final Value<String> marketingImages;
  final Value<String?> marketingPdfUrl;
  final Value<String?> marketingCopy;
  final Value<String> referralCode;
  final Value<int> rowid;
  const ItemsCompanion({
    this.id = const Value.absent(),
    this.businessId = const Value.absent(),
    this.type = const Value.absent(),
    this.name = const Value.absent(),
    this.description = const Value.absent(),
    this.basePrice = const Value.absent(),
    this.currency = const Value.absent(),
    this.stockQuantity = const Value.absent(),
    this.reservedQuantity = const Value.absent(),
    this.ttlMinutes = const Value.absent(),
    this.visibility = const Value.absent(),
    this.requiresApproval = const Value.absent(),
    this.isActive = const Value.absent(),
    this.sortOrder = const Value.absent(),
    this.details = const Value.absent(),
    this.marketingImages = const Value.absent(),
    this.marketingPdfUrl = const Value.absent(),
    this.marketingCopy = const Value.absent(),
    this.referralCode = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  ItemsCompanion.insert({
    required String id,
    required String businessId,
    required String type,
    required String name,
    this.description = const Value.absent(),
    required int basePrice,
    required String currency,
    this.stockQuantity = const Value.absent(),
    this.reservedQuantity = const Value.absent(),
    this.ttlMinutes = const Value.absent(),
    this.visibility = const Value.absent(),
    this.requiresApproval = const Value.absent(),
    this.isActive = const Value.absent(),
    this.sortOrder = const Value.absent(),
    required String details,
    this.marketingImages = const Value.absent(),
    this.marketingPdfUrl = const Value.absent(),
    this.marketingCopy = const Value.absent(),
    required String referralCode,
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        businessId = Value(businessId),
        type = Value(type),
        name = Value(name),
        basePrice = Value(basePrice),
        currency = Value(currency),
        details = Value(details),
        referralCode = Value(referralCode);
  static Insertable<Item> custom({
    Expression<String>? id,
    Expression<String>? businessId,
    Expression<String>? type,
    Expression<String>? name,
    Expression<String>? description,
    Expression<int>? basePrice,
    Expression<String>? currency,
    Expression<int>? stockQuantity,
    Expression<int>? reservedQuantity,
    Expression<int>? ttlMinutes,
    Expression<String>? visibility,
    Expression<bool>? requiresApproval,
    Expression<bool>? isActive,
    Expression<int>? sortOrder,
    Expression<String>? details,
    Expression<String>? marketingImages,
    Expression<String>? marketingPdfUrl,
    Expression<String>? marketingCopy,
    Expression<String>? referralCode,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (businessId != null) 'business_id': businessId,
      if (type != null) 'type': type,
      if (name != null) 'name': name,
      if (description != null) 'description': description,
      if (basePrice != null) 'base_price': basePrice,
      if (currency != null) 'currency': currency,
      if (stockQuantity != null) 'stock_quantity': stockQuantity,
      if (reservedQuantity != null) 'reserved_quantity': reservedQuantity,
      if (ttlMinutes != null) 'ttl_minutes': ttlMinutes,
      if (visibility != null) 'visibility': visibility,
      if (requiresApproval != null) 'requires_approval': requiresApproval,
      if (isActive != null) 'is_active': isActive,
      if (sortOrder != null) 'sort_order': sortOrder,
      if (details != null) 'details': details,
      if (marketingImages != null) 'marketing_images': marketingImages,
      if (marketingPdfUrl != null) 'marketing_pdf_url': marketingPdfUrl,
      if (marketingCopy != null) 'marketing_copy': marketingCopy,
      if (referralCode != null) 'referral_code': referralCode,
      if (rowid != null) 'rowid': rowid,
    });
  }

  ItemsCompanion copyWith(
      {Value<String>? id,
      Value<String>? businessId,
      Value<String>? type,
      Value<String>? name,
      Value<String?>? description,
      Value<int>? basePrice,
      Value<String>? currency,
      Value<int>? stockQuantity,
      Value<int>? reservedQuantity,
      Value<int?>? ttlMinutes,
      Value<String>? visibility,
      Value<bool>? requiresApproval,
      Value<bool>? isActive,
      Value<int>? sortOrder,
      Value<String>? details,
      Value<String>? marketingImages,
      Value<String?>? marketingPdfUrl,
      Value<String?>? marketingCopy,
      Value<String>? referralCode,
      Value<int>? rowid}) {
    return ItemsCompanion(
      id: id ?? this.id,
      businessId: businessId ?? this.businessId,
      type: type ?? this.type,
      name: name ?? this.name,
      description: description ?? this.description,
      basePrice: basePrice ?? this.basePrice,
      currency: currency ?? this.currency,
      stockQuantity: stockQuantity ?? this.stockQuantity,
      reservedQuantity: reservedQuantity ?? this.reservedQuantity,
      ttlMinutes: ttlMinutes ?? this.ttlMinutes,
      visibility: visibility ?? this.visibility,
      requiresApproval: requiresApproval ?? this.requiresApproval,
      isActive: isActive ?? this.isActive,
      sortOrder: sortOrder ?? this.sortOrder,
      details: details ?? this.details,
      marketingImages: marketingImages ?? this.marketingImages,
      marketingPdfUrl: marketingPdfUrl ?? this.marketingPdfUrl,
      marketingCopy: marketingCopy ?? this.marketingCopy,
      referralCode: referralCode ?? this.referralCode,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (businessId.present) {
      map['business_id'] = Variable<String>(businessId.value);
    }
    if (type.present) {
      map['type'] = Variable<String>(type.value);
    }
    if (name.present) {
      map['name'] = Variable<String>(name.value);
    }
    if (description.present) {
      map['description'] = Variable<String>(description.value);
    }
    if (basePrice.present) {
      map['base_price'] = Variable<int>(basePrice.value);
    }
    if (currency.present) {
      map['currency'] = Variable<String>(currency.value);
    }
    if (stockQuantity.present) {
      map['stock_quantity'] = Variable<int>(stockQuantity.value);
    }
    if (reservedQuantity.present) {
      map['reserved_quantity'] = Variable<int>(reservedQuantity.value);
    }
    if (ttlMinutes.present) {
      map['ttl_minutes'] = Variable<int>(ttlMinutes.value);
    }
    if (visibility.present) {
      map['visibility'] = Variable<String>(visibility.value);
    }
    if (requiresApproval.present) {
      map['requires_approval'] = Variable<bool>(requiresApproval.value);
    }
    if (isActive.present) {
      map['is_active'] = Variable<bool>(isActive.value);
    }
    if (sortOrder.present) {
      map['sort_order'] = Variable<int>(sortOrder.value);
    }
    if (details.present) {
      map['details'] = Variable<String>(details.value);
    }
    if (marketingImages.present) {
      map['marketing_images'] = Variable<String>(marketingImages.value);
    }
    if (marketingPdfUrl.present) {
      map['marketing_pdf_url'] = Variable<String>(marketingPdfUrl.value);
    }
    if (marketingCopy.present) {
      map['marketing_copy'] = Variable<String>(marketingCopy.value);
    }
    if (referralCode.present) {
      map['referral_code'] = Variable<String>(referralCode.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('ItemsCompanion(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('type: $type, ')
          ..write('name: $name, ')
          ..write('description: $description, ')
          ..write('basePrice: $basePrice, ')
          ..write('currency: $currency, ')
          ..write('stockQuantity: $stockQuantity, ')
          ..write('reservedQuantity: $reservedQuantity, ')
          ..write('ttlMinutes: $ttlMinutes, ')
          ..write('visibility: $visibility, ')
          ..write('requiresApproval: $requiresApproval, ')
          ..write('isActive: $isActive, ')
          ..write('sortOrder: $sortOrder, ')
          ..write('details: $details, ')
          ..write('marketingImages: $marketingImages, ')
          ..write('marketingPdfUrl: $marketingPdfUrl, ')
          ..write('marketingCopy: $marketingCopy, ')
          ..write('referralCode: $referralCode, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $OrdersTable extends Orders with TableInfo<$OrdersTable, Order> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $OrdersTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _businessIdMeta =
      const VerificationMeta('businessId');
  @override
  late final GeneratedColumn<String> businessId = GeneratedColumn<String>(
      'business_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _customerIdMeta =
      const VerificationMeta('customerId');
  @override
  late final GeneratedColumn<String> customerId = GeneratedColumn<String>(
      'customer_id', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _customerPhoneMeta =
      const VerificationMeta('customerPhone');
  @override
  late final GeneratedColumn<String> customerPhone = GeneratedColumn<String>(
      'customer_phone', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _customerNameMeta =
      const VerificationMeta('customerName');
  @override
  late final GeneratedColumn<String> customerName = GeneratedColumn<String>(
      'customer_name', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _agentIdMeta =
      const VerificationMeta('agentId');
  @override
  late final GeneratedColumn<String> agentId = GeneratedColumn<String>(
      'agent_id', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _courierIdMeta =
      const VerificationMeta('courierId');
  @override
  late final GeneratedColumn<String> courierId = GeneratedColumn<String>(
      'courier_id', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _cashierIdMeta =
      const VerificationMeta('cashierId');
  @override
  late final GeneratedColumn<String> cashierId = GeneratedColumn<String>(
      'cashier_id', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _basePriceMeta =
      const VerificationMeta('basePrice');
  @override
  late final GeneratedColumn<int> basePrice = GeneratedColumn<int>(
      'base_price', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);
  static const VerificationMeta _finalPriceMeta =
      const VerificationMeta('finalPrice');
  @override
  late final GeneratedColumn<int> finalPrice = GeneratedColumn<int>(
      'final_price', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);
  static const VerificationMeta _commissionAmountMeta =
      const VerificationMeta('commissionAmount');
  @override
  late final GeneratedColumn<int> commissionAmount = GeneratedColumn<int>(
      'commission_amount', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);
  static const VerificationMeta _deliveryFeeMeta =
      const VerificationMeta('deliveryFee');
  @override
  late final GeneratedColumn<int> deliveryFee = GeneratedColumn<int>(
      'delivery_fee', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));
  static const VerificationMeta _currencyMeta =
      const VerificationMeta('currency');
  @override
  late final GeneratedColumn<String> currency = GeneratedColumn<String>(
      'currency', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _statusMeta = const VerificationMeta('status');
  @override
  late final GeneratedColumn<String> status = GeneratedColumn<String>(
      'status', aliasedName, false,
      type: DriftSqlType.string,
      requiredDuringInsert: false,
      defaultValue: const Constant('RESERVED'));
  static const VerificationMeta _deliveryTypeMeta =
      const VerificationMeta('deliveryType');
  @override
  late final GeneratedColumn<String> deliveryType = GeneratedColumn<String>(
      'delivery_type', aliasedName, false,
      type: DriftSqlType.string,
      requiredDuringInsert: false,
      defaultValue: const Constant('PICKUP'));
  static const VerificationMeta _paymentMethodMeta =
      const VerificationMeta('paymentMethod');
  @override
  late final GeneratedColumn<String> paymentMethod = GeneratedColumn<String>(
      'payment_method', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _qrTokenMeta =
      const VerificationMeta('qrToken');
  @override
  late final GeneratedColumn<String> qrToken = GeneratedColumn<String>(
      'qr_token', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _magicLinkTokenMeta =
      const VerificationMeta('magicLinkToken');
  @override
  late final GeneratedColumn<String> magicLinkToken = GeneratedColumn<String>(
      'magic_link_token', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _magicLinkExpiresMeta =
      const VerificationMeta('magicLinkExpires');
  @override
  late final GeneratedColumn<DateTime> magicLinkExpires =
      GeneratedColumn<DateTime>('magic_link_expires', aliasedName, false,
          type: DriftSqlType.dateTime, requiredDuringInsert: true);
  static const VerificationMeta _reservedAtMeta =
      const VerificationMeta('reservedAt');
  @override
  late final GeneratedColumn<DateTime> reservedAt = GeneratedColumn<DateTime>(
      'reserved_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _expiresAtMeta =
      const VerificationMeta('expiresAt');
  @override
  late final GeneratedColumn<DateTime> expiresAt = GeneratedColumn<DateTime>(
      'expires_at', aliasedName, false,
      type: DriftSqlType.dateTime, requiredDuringInsert: true);
  static const VerificationMeta _paidAtMeta = const VerificationMeta('paidAt');
  @override
  late final GeneratedColumn<DateTime> paidAt = GeneratedColumn<DateTime>(
      'paid_at', aliasedName, true,
      type: DriftSqlType.dateTime, requiredDuringInsert: false);
  static const VerificationMeta _completedAtMeta =
      const VerificationMeta('completedAt');
  @override
  late final GeneratedColumn<DateTime> completedAt = GeneratedColumn<DateTime>(
      'completed_at', aliasedName, true,
      type: DriftSqlType.dateTime, requiredDuringInsert: false);
  static const VerificationMeta _cancelledAtMeta =
      const VerificationMeta('cancelledAt');
  @override
  late final GeneratedColumn<DateTime> cancelledAt = GeneratedColumn<DateTime>(
      'cancelled_at', aliasedName, true,
      type: DriftSqlType.dateTime, requiredDuringInsert: false);
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _updatedAtMeta =
      const VerificationMeta('updatedAt');
  @override
  late final GeneratedColumn<DateTime> updatedAt = GeneratedColumn<DateTime>(
      'updated_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _deliveryAddressMeta =
      const VerificationMeta('deliveryAddress');
  @override
  late final GeneratedColumn<String> deliveryAddress = GeneratedColumn<String>(
      'delivery_address', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _deliveryLatMeta =
      const VerificationMeta('deliveryLat');
  @override
  late final GeneratedColumn<double> deliveryLat = GeneratedColumn<double>(
      'delivery_lat', aliasedName, true,
      type: DriftSqlType.double, requiredDuringInsert: false);
  static const VerificationMeta _deliveryLngMeta =
      const VerificationMeta('deliveryLng');
  @override
  late final GeneratedColumn<double> deliveryLng = GeneratedColumn<double>(
      'delivery_lng', aliasedName, true,
      type: DriftSqlType.double, requiredDuringInsert: false);
  static const VerificationMeta _deliveryNotesMeta =
      const VerificationMeta('deliveryNotes');
  @override
  late final GeneratedColumn<String> deliveryNotes = GeneratedColumn<String>(
      'delivery_notes', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        businessId,
        customerId,
        customerPhone,
        customerName,
        agentId,
        courierId,
        cashierId,
        basePrice,
        finalPrice,
        commissionAmount,
        deliveryFee,
        currency,
        status,
        deliveryType,
        paymentMethod,
        qrToken,
        magicLinkToken,
        magicLinkExpires,
        reservedAt,
        expiresAt,
        paidAt,
        completedAt,
        cancelledAt,
        createdAt,
        updatedAt,
        deliveryAddress,
        deliveryLat,
        deliveryLng,
        deliveryNotes
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'orders';
  @override
  VerificationContext validateIntegrity(Insertable<Order> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('business_id')) {
      context.handle(
          _businessIdMeta,
          businessId.isAcceptableOrUnknown(
              data['business_id']!, _businessIdMeta));
    } else if (isInserting) {
      context.missing(_businessIdMeta);
    }
    if (data.containsKey('customer_id')) {
      context.handle(
          _customerIdMeta,
          customerId.isAcceptableOrUnknown(
              data['customer_id']!, _customerIdMeta));
    }
    if (data.containsKey('customer_phone')) {
      context.handle(
          _customerPhoneMeta,
          customerPhone.isAcceptableOrUnknown(
              data['customer_phone']!, _customerPhoneMeta));
    } else if (isInserting) {
      context.missing(_customerPhoneMeta);
    }
    if (data.containsKey('customer_name')) {
      context.handle(
          _customerNameMeta,
          customerName.isAcceptableOrUnknown(
              data['customer_name']!, _customerNameMeta));
    }
    if (data.containsKey('agent_id')) {
      context.handle(_agentIdMeta,
          agentId.isAcceptableOrUnknown(data['agent_id']!, _agentIdMeta));
    }
    if (data.containsKey('courier_id')) {
      context.handle(_courierIdMeta,
          courierId.isAcceptableOrUnknown(data['courier_id']!, _courierIdMeta));
    }
    if (data.containsKey('cashier_id')) {
      context.handle(_cashierIdMeta,
          cashierId.isAcceptableOrUnknown(data['cashier_id']!, _cashierIdMeta));
    }
    if (data.containsKey('base_price')) {
      context.handle(_basePriceMeta,
          basePrice.isAcceptableOrUnknown(data['base_price']!, _basePriceMeta));
    } else if (isInserting) {
      context.missing(_basePriceMeta);
    }
    if (data.containsKey('final_price')) {
      context.handle(
          _finalPriceMeta,
          finalPrice.isAcceptableOrUnknown(
              data['final_price']!, _finalPriceMeta));
    } else if (isInserting) {
      context.missing(_finalPriceMeta);
    }
    if (data.containsKey('commission_amount')) {
      context.handle(
          _commissionAmountMeta,
          commissionAmount.isAcceptableOrUnknown(
              data['commission_amount']!, _commissionAmountMeta));
    } else if (isInserting) {
      context.missing(_commissionAmountMeta);
    }
    if (data.containsKey('delivery_fee')) {
      context.handle(
          _deliveryFeeMeta,
          deliveryFee.isAcceptableOrUnknown(
              data['delivery_fee']!, _deliveryFeeMeta));
    }
    if (data.containsKey('currency')) {
      context.handle(_currencyMeta,
          currency.isAcceptableOrUnknown(data['currency']!, _currencyMeta));
    } else if (isInserting) {
      context.missing(_currencyMeta);
    }
    if (data.containsKey('status')) {
      context.handle(_statusMeta,
          status.isAcceptableOrUnknown(data['status']!, _statusMeta));
    }
    if (data.containsKey('delivery_type')) {
      context.handle(
          _deliveryTypeMeta,
          deliveryType.isAcceptableOrUnknown(
              data['delivery_type']!, _deliveryTypeMeta));
    }
    if (data.containsKey('payment_method')) {
      context.handle(
          _paymentMethodMeta,
          paymentMethod.isAcceptableOrUnknown(
              data['payment_method']!, _paymentMethodMeta));
    }
    if (data.containsKey('qr_token')) {
      context.handle(_qrTokenMeta,
          qrToken.isAcceptableOrUnknown(data['qr_token']!, _qrTokenMeta));
    } else if (isInserting) {
      context.missing(_qrTokenMeta);
    }
    if (data.containsKey('magic_link_token')) {
      context.handle(
          _magicLinkTokenMeta,
          magicLinkToken.isAcceptableOrUnknown(
              data['magic_link_token']!, _magicLinkTokenMeta));
    } else if (isInserting) {
      context.missing(_magicLinkTokenMeta);
    }
    if (data.containsKey('magic_link_expires')) {
      context.handle(
          _magicLinkExpiresMeta,
          magicLinkExpires.isAcceptableOrUnknown(
              data['magic_link_expires']!, _magicLinkExpiresMeta));
    } else if (isInserting) {
      context.missing(_magicLinkExpiresMeta);
    }
    if (data.containsKey('reserved_at')) {
      context.handle(
          _reservedAtMeta,
          reservedAt.isAcceptableOrUnknown(
              data['reserved_at']!, _reservedAtMeta));
    }
    if (data.containsKey('expires_at')) {
      context.handle(_expiresAtMeta,
          expiresAt.isAcceptableOrUnknown(data['expires_at']!, _expiresAtMeta));
    } else if (isInserting) {
      context.missing(_expiresAtMeta);
    }
    if (data.containsKey('paid_at')) {
      context.handle(_paidAtMeta,
          paidAt.isAcceptableOrUnknown(data['paid_at']!, _paidAtMeta));
    }
    if (data.containsKey('completed_at')) {
      context.handle(
          _completedAtMeta,
          completedAt.isAcceptableOrUnknown(
              data['completed_at']!, _completedAtMeta));
    }
    if (data.containsKey('cancelled_at')) {
      context.handle(
          _cancelledAtMeta,
          cancelledAt.isAcceptableOrUnknown(
              data['cancelled_at']!, _cancelledAtMeta));
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    if (data.containsKey('updated_at')) {
      context.handle(_updatedAtMeta,
          updatedAt.isAcceptableOrUnknown(data['updated_at']!, _updatedAtMeta));
    }
    if (data.containsKey('delivery_address')) {
      context.handle(
          _deliveryAddressMeta,
          deliveryAddress.isAcceptableOrUnknown(
              data['delivery_address']!, _deliveryAddressMeta));
    }
    if (data.containsKey('delivery_lat')) {
      context.handle(
          _deliveryLatMeta,
          deliveryLat.isAcceptableOrUnknown(
              data['delivery_lat']!, _deliveryLatMeta));
    }
    if (data.containsKey('delivery_lng')) {
      context.handle(
          _deliveryLngMeta,
          deliveryLng.isAcceptableOrUnknown(
              data['delivery_lng']!, _deliveryLngMeta));
    }
    if (data.containsKey('delivery_notes')) {
      context.handle(
          _deliveryNotesMeta,
          deliveryNotes.isAcceptableOrUnknown(
              data['delivery_notes']!, _deliveryNotesMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  Order map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return Order(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      businessId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}business_id'])!,
      customerId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}customer_id']),
      customerPhone: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}customer_phone'])!,
      customerName: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}customer_name']),
      agentId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}agent_id']),
      courierId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}courier_id']),
      cashierId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}cashier_id']),
      basePrice: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}base_price'])!,
      finalPrice: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}final_price'])!,
      commissionAmount: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}commission_amount'])!,
      deliveryFee: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}delivery_fee'])!,
      currency: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}currency'])!,
      status: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}status'])!,
      deliveryType: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}delivery_type'])!,
      paymentMethod: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}payment_method']),
      qrToken: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}qr_token'])!,
      magicLinkToken: attachedDatabase.typeMapping.read(
          DriftSqlType.string, data['${effectivePrefix}magic_link_token'])!,
      magicLinkExpires: attachedDatabase.typeMapping.read(
          DriftSqlType.dateTime, data['${effectivePrefix}magic_link_expires'])!,
      reservedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}reserved_at'])!,
      expiresAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}expires_at'])!,
      paidAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}paid_at']),
      completedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}completed_at']),
      cancelledAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}cancelled_at']),
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
      updatedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}updated_at'])!,
      deliveryAddress: attachedDatabase.typeMapping.read(
          DriftSqlType.string, data['${effectivePrefix}delivery_address']),
      deliveryLat: attachedDatabase.typeMapping
          .read(DriftSqlType.double, data['${effectivePrefix}delivery_lat']),
      deliveryLng: attachedDatabase.typeMapping
          .read(DriftSqlType.double, data['${effectivePrefix}delivery_lng']),
      deliveryNotes: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}delivery_notes']),
    );
  }

  @override
  $OrdersTable createAlias(String alias) {
    return $OrdersTable(attachedDatabase, alias);
  }
}

class Order extends DataClass implements Insertable<Order> {
  final String id;
  final String businessId;
  final String? customerId;
  final String customerPhone;
  final String? customerName;
  final String? agentId;
  final String? courierId;
  final String? cashierId;
  final int basePrice;
  final int finalPrice;
  final int commissionAmount;
  final int deliveryFee;
  final String currency;
  final String status;
  final String deliveryType;
  final String? paymentMethod;
  final String qrToken;
  final String magicLinkToken;
  final DateTime magicLinkExpires;
  final DateTime reservedAt;
  final DateTime expiresAt;
  final DateTime? paidAt;
  final DateTime? completedAt;
  final DateTime? cancelledAt;
  final DateTime createdAt;
  final DateTime updatedAt;
  final String? deliveryAddress;
  final double? deliveryLat;
  final double? deliveryLng;
  final String? deliveryNotes;
  const Order(
      {required this.id,
      required this.businessId,
      this.customerId,
      required this.customerPhone,
      this.customerName,
      this.agentId,
      this.courierId,
      this.cashierId,
      required this.basePrice,
      required this.finalPrice,
      required this.commissionAmount,
      required this.deliveryFee,
      required this.currency,
      required this.status,
      required this.deliveryType,
      this.paymentMethod,
      required this.qrToken,
      required this.magicLinkToken,
      required this.magicLinkExpires,
      required this.reservedAt,
      required this.expiresAt,
      this.paidAt,
      this.completedAt,
      this.cancelledAt,
      required this.createdAt,
      required this.updatedAt,
      this.deliveryAddress,
      this.deliveryLat,
      this.deliveryLng,
      this.deliveryNotes});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['business_id'] = Variable<String>(businessId);
    if (!nullToAbsent || customerId != null) {
      map['customer_id'] = Variable<String>(customerId);
    }
    map['customer_phone'] = Variable<String>(customerPhone);
    if (!nullToAbsent || customerName != null) {
      map['customer_name'] = Variable<String>(customerName);
    }
    if (!nullToAbsent || agentId != null) {
      map['agent_id'] = Variable<String>(agentId);
    }
    if (!nullToAbsent || courierId != null) {
      map['courier_id'] = Variable<String>(courierId);
    }
    if (!nullToAbsent || cashierId != null) {
      map['cashier_id'] = Variable<String>(cashierId);
    }
    map['base_price'] = Variable<int>(basePrice);
    map['final_price'] = Variable<int>(finalPrice);
    map['commission_amount'] = Variable<int>(commissionAmount);
    map['delivery_fee'] = Variable<int>(deliveryFee);
    map['currency'] = Variable<String>(currency);
    map['status'] = Variable<String>(status);
    map['delivery_type'] = Variable<String>(deliveryType);
    if (!nullToAbsent || paymentMethod != null) {
      map['payment_method'] = Variable<String>(paymentMethod);
    }
    map['qr_token'] = Variable<String>(qrToken);
    map['magic_link_token'] = Variable<String>(magicLinkToken);
    map['magic_link_expires'] = Variable<DateTime>(magicLinkExpires);
    map['reserved_at'] = Variable<DateTime>(reservedAt);
    map['expires_at'] = Variable<DateTime>(expiresAt);
    if (!nullToAbsent || paidAt != null) {
      map['paid_at'] = Variable<DateTime>(paidAt);
    }
    if (!nullToAbsent || completedAt != null) {
      map['completed_at'] = Variable<DateTime>(completedAt);
    }
    if (!nullToAbsent || cancelledAt != null) {
      map['cancelled_at'] = Variable<DateTime>(cancelledAt);
    }
    map['created_at'] = Variable<DateTime>(createdAt);
    map['updated_at'] = Variable<DateTime>(updatedAt);
    if (!nullToAbsent || deliveryAddress != null) {
      map['delivery_address'] = Variable<String>(deliveryAddress);
    }
    if (!nullToAbsent || deliveryLat != null) {
      map['delivery_lat'] = Variable<double>(deliveryLat);
    }
    if (!nullToAbsent || deliveryLng != null) {
      map['delivery_lng'] = Variable<double>(deliveryLng);
    }
    if (!nullToAbsent || deliveryNotes != null) {
      map['delivery_notes'] = Variable<String>(deliveryNotes);
    }
    return map;
  }

  OrdersCompanion toCompanion(bool nullToAbsent) {
    return OrdersCompanion(
      id: Value(id),
      businessId: Value(businessId),
      customerId: customerId == null && nullToAbsent
          ? const Value.absent()
          : Value(customerId),
      customerPhone: Value(customerPhone),
      customerName: customerName == null && nullToAbsent
          ? const Value.absent()
          : Value(customerName),
      agentId: agentId == null && nullToAbsent
          ? const Value.absent()
          : Value(agentId),
      courierId: courierId == null && nullToAbsent
          ? const Value.absent()
          : Value(courierId),
      cashierId: cashierId == null && nullToAbsent
          ? const Value.absent()
          : Value(cashierId),
      basePrice: Value(basePrice),
      finalPrice: Value(finalPrice),
      commissionAmount: Value(commissionAmount),
      deliveryFee: Value(deliveryFee),
      currency: Value(currency),
      status: Value(status),
      deliveryType: Value(deliveryType),
      paymentMethod: paymentMethod == null && nullToAbsent
          ? const Value.absent()
          : Value(paymentMethod),
      qrToken: Value(qrToken),
      magicLinkToken: Value(magicLinkToken),
      magicLinkExpires: Value(magicLinkExpires),
      reservedAt: Value(reservedAt),
      expiresAt: Value(expiresAt),
      paidAt:
          paidAt == null && nullToAbsent ? const Value.absent() : Value(paidAt),
      completedAt: completedAt == null && nullToAbsent
          ? const Value.absent()
          : Value(completedAt),
      cancelledAt: cancelledAt == null && nullToAbsent
          ? const Value.absent()
          : Value(cancelledAt),
      createdAt: Value(createdAt),
      updatedAt: Value(updatedAt),
      deliveryAddress: deliveryAddress == null && nullToAbsent
          ? const Value.absent()
          : Value(deliveryAddress),
      deliveryLat: deliveryLat == null && nullToAbsent
          ? const Value.absent()
          : Value(deliveryLat),
      deliveryLng: deliveryLng == null && nullToAbsent
          ? const Value.absent()
          : Value(deliveryLng),
      deliveryNotes: deliveryNotes == null && nullToAbsent
          ? const Value.absent()
          : Value(deliveryNotes),
    );
  }

  factory Order.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return Order(
      id: serializer.fromJson<String>(json['id']),
      businessId: serializer.fromJson<String>(json['businessId']),
      customerId: serializer.fromJson<String?>(json['customerId']),
      customerPhone: serializer.fromJson<String>(json['customerPhone']),
      customerName: serializer.fromJson<String?>(json['customerName']),
      agentId: serializer.fromJson<String?>(json['agentId']),
      courierId: serializer.fromJson<String?>(json['courierId']),
      cashierId: serializer.fromJson<String?>(json['cashierId']),
      basePrice: serializer.fromJson<int>(json['basePrice']),
      finalPrice: serializer.fromJson<int>(json['finalPrice']),
      commissionAmount: serializer.fromJson<int>(json['commissionAmount']),
      deliveryFee: serializer.fromJson<int>(json['deliveryFee']),
      currency: serializer.fromJson<String>(json['currency']),
      status: serializer.fromJson<String>(json['status']),
      deliveryType: serializer.fromJson<String>(json['deliveryType']),
      paymentMethod: serializer.fromJson<String?>(json['paymentMethod']),
      qrToken: serializer.fromJson<String>(json['qrToken']),
      magicLinkToken: serializer.fromJson<String>(json['magicLinkToken']),
      magicLinkExpires: serializer.fromJson<DateTime>(json['magicLinkExpires']),
      reservedAt: serializer.fromJson<DateTime>(json['reservedAt']),
      expiresAt: serializer.fromJson<DateTime>(json['expiresAt']),
      paidAt: serializer.fromJson<DateTime?>(json['paidAt']),
      completedAt: serializer.fromJson<DateTime?>(json['completedAt']),
      cancelledAt: serializer.fromJson<DateTime?>(json['cancelledAt']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
      updatedAt: serializer.fromJson<DateTime>(json['updatedAt']),
      deliveryAddress: serializer.fromJson<String?>(json['deliveryAddress']),
      deliveryLat: serializer.fromJson<double?>(json['deliveryLat']),
      deliveryLng: serializer.fromJson<double?>(json['deliveryLng']),
      deliveryNotes: serializer.fromJson<String?>(json['deliveryNotes']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'businessId': serializer.toJson<String>(businessId),
      'customerId': serializer.toJson<String?>(customerId),
      'customerPhone': serializer.toJson<String>(customerPhone),
      'customerName': serializer.toJson<String?>(customerName),
      'agentId': serializer.toJson<String?>(agentId),
      'courierId': serializer.toJson<String?>(courierId),
      'cashierId': serializer.toJson<String?>(cashierId),
      'basePrice': serializer.toJson<int>(basePrice),
      'finalPrice': serializer.toJson<int>(finalPrice),
      'commissionAmount': serializer.toJson<int>(commissionAmount),
      'deliveryFee': serializer.toJson<int>(deliveryFee),
      'currency': serializer.toJson<String>(currency),
      'status': serializer.toJson<String>(status),
      'deliveryType': serializer.toJson<String>(deliveryType),
      'paymentMethod': serializer.toJson<String?>(paymentMethod),
      'qrToken': serializer.toJson<String>(qrToken),
      'magicLinkToken': serializer.toJson<String>(magicLinkToken),
      'magicLinkExpires': serializer.toJson<DateTime>(magicLinkExpires),
      'reservedAt': serializer.toJson<DateTime>(reservedAt),
      'expiresAt': serializer.toJson<DateTime>(expiresAt),
      'paidAt': serializer.toJson<DateTime?>(paidAt),
      'completedAt': serializer.toJson<DateTime?>(completedAt),
      'cancelledAt': serializer.toJson<DateTime?>(cancelledAt),
      'createdAt': serializer.toJson<DateTime>(createdAt),
      'updatedAt': serializer.toJson<DateTime>(updatedAt),
      'deliveryAddress': serializer.toJson<String?>(deliveryAddress),
      'deliveryLat': serializer.toJson<double?>(deliveryLat),
      'deliveryLng': serializer.toJson<double?>(deliveryLng),
      'deliveryNotes': serializer.toJson<String?>(deliveryNotes),
    };
  }

  Order copyWith(
          {String? id,
          String? businessId,
          Value<String?> customerId = const Value.absent(),
          String? customerPhone,
          Value<String?> customerName = const Value.absent(),
          Value<String?> agentId = const Value.absent(),
          Value<String?> courierId = const Value.absent(),
          Value<String?> cashierId = const Value.absent(),
          int? basePrice,
          int? finalPrice,
          int? commissionAmount,
          int? deliveryFee,
          String? currency,
          String? status,
          String? deliveryType,
          Value<String?> paymentMethod = const Value.absent(),
          String? qrToken,
          String? magicLinkToken,
          DateTime? magicLinkExpires,
          DateTime? reservedAt,
          DateTime? expiresAt,
          Value<DateTime?> paidAt = const Value.absent(),
          Value<DateTime?> completedAt = const Value.absent(),
          Value<DateTime?> cancelledAt = const Value.absent(),
          DateTime? createdAt,
          DateTime? updatedAt,
          Value<String?> deliveryAddress = const Value.absent(),
          Value<double?> deliveryLat = const Value.absent(),
          Value<double?> deliveryLng = const Value.absent(),
          Value<String?> deliveryNotes = const Value.absent()}) =>
      Order(
        id: id ?? this.id,
        businessId: businessId ?? this.businessId,
        customerId: customerId.present ? customerId.value : this.customerId,
        customerPhone: customerPhone ?? this.customerPhone,
        customerName:
            customerName.present ? customerName.value : this.customerName,
        agentId: agentId.present ? agentId.value : this.agentId,
        courierId: courierId.present ? courierId.value : this.courierId,
        cashierId: cashierId.present ? cashierId.value : this.cashierId,
        basePrice: basePrice ?? this.basePrice,
        finalPrice: finalPrice ?? this.finalPrice,
        commissionAmount: commissionAmount ?? this.commissionAmount,
        deliveryFee: deliveryFee ?? this.deliveryFee,
        currency: currency ?? this.currency,
        status: status ?? this.status,
        deliveryType: deliveryType ?? this.deliveryType,
        paymentMethod:
            paymentMethod.present ? paymentMethod.value : this.paymentMethod,
        qrToken: qrToken ?? this.qrToken,
        magicLinkToken: magicLinkToken ?? this.magicLinkToken,
        magicLinkExpires: magicLinkExpires ?? this.magicLinkExpires,
        reservedAt: reservedAt ?? this.reservedAt,
        expiresAt: expiresAt ?? this.expiresAt,
        paidAt: paidAt.present ? paidAt.value : this.paidAt,
        completedAt: completedAt.present ? completedAt.value : this.completedAt,
        cancelledAt: cancelledAt.present ? cancelledAt.value : this.cancelledAt,
        createdAt: createdAt ?? this.createdAt,
        updatedAt: updatedAt ?? this.updatedAt,
        deliveryAddress: deliveryAddress.present
            ? deliveryAddress.value
            : this.deliveryAddress,
        deliveryLat: deliveryLat.present ? deliveryLat.value : this.deliveryLat,
        deliveryLng: deliveryLng.present ? deliveryLng.value : this.deliveryLng,
        deliveryNotes:
            deliveryNotes.present ? deliveryNotes.value : this.deliveryNotes,
      );
  Order copyWithCompanion(OrdersCompanion data) {
    return Order(
      id: data.id.present ? data.id.value : this.id,
      businessId:
          data.businessId.present ? data.businessId.value : this.businessId,
      customerId:
          data.customerId.present ? data.customerId.value : this.customerId,
      customerPhone: data.customerPhone.present
          ? data.customerPhone.value
          : this.customerPhone,
      customerName: data.customerName.present
          ? data.customerName.value
          : this.customerName,
      agentId: data.agentId.present ? data.agentId.value : this.agentId,
      courierId: data.courierId.present ? data.courierId.value : this.courierId,
      cashierId: data.cashierId.present ? data.cashierId.value : this.cashierId,
      basePrice: data.basePrice.present ? data.basePrice.value : this.basePrice,
      finalPrice:
          data.finalPrice.present ? data.finalPrice.value : this.finalPrice,
      commissionAmount: data.commissionAmount.present
          ? data.commissionAmount.value
          : this.commissionAmount,
      deliveryFee:
          data.deliveryFee.present ? data.deliveryFee.value : this.deliveryFee,
      currency: data.currency.present ? data.currency.value : this.currency,
      status: data.status.present ? data.status.value : this.status,
      deliveryType: data.deliveryType.present
          ? data.deliveryType.value
          : this.deliveryType,
      paymentMethod: data.paymentMethod.present
          ? data.paymentMethod.value
          : this.paymentMethod,
      qrToken: data.qrToken.present ? data.qrToken.value : this.qrToken,
      magicLinkToken: data.magicLinkToken.present
          ? data.magicLinkToken.value
          : this.magicLinkToken,
      magicLinkExpires: data.magicLinkExpires.present
          ? data.magicLinkExpires.value
          : this.magicLinkExpires,
      reservedAt:
          data.reservedAt.present ? data.reservedAt.value : this.reservedAt,
      expiresAt: data.expiresAt.present ? data.expiresAt.value : this.expiresAt,
      paidAt: data.paidAt.present ? data.paidAt.value : this.paidAt,
      completedAt:
          data.completedAt.present ? data.completedAt.value : this.completedAt,
      cancelledAt:
          data.cancelledAt.present ? data.cancelledAt.value : this.cancelledAt,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
      updatedAt: data.updatedAt.present ? data.updatedAt.value : this.updatedAt,
      deliveryAddress: data.deliveryAddress.present
          ? data.deliveryAddress.value
          : this.deliveryAddress,
      deliveryLat:
          data.deliveryLat.present ? data.deliveryLat.value : this.deliveryLat,
      deliveryLng:
          data.deliveryLng.present ? data.deliveryLng.value : this.deliveryLng,
      deliveryNotes: data.deliveryNotes.present
          ? data.deliveryNotes.value
          : this.deliveryNotes,
    );
  }

  @override
  String toString() {
    return (StringBuffer('Order(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('customerId: $customerId, ')
          ..write('customerPhone: $customerPhone, ')
          ..write('customerName: $customerName, ')
          ..write('agentId: $agentId, ')
          ..write('courierId: $courierId, ')
          ..write('cashierId: $cashierId, ')
          ..write('basePrice: $basePrice, ')
          ..write('finalPrice: $finalPrice, ')
          ..write('commissionAmount: $commissionAmount, ')
          ..write('deliveryFee: $deliveryFee, ')
          ..write('currency: $currency, ')
          ..write('status: $status, ')
          ..write('deliveryType: $deliveryType, ')
          ..write('paymentMethod: $paymentMethod, ')
          ..write('qrToken: $qrToken, ')
          ..write('magicLinkToken: $magicLinkToken, ')
          ..write('magicLinkExpires: $magicLinkExpires, ')
          ..write('reservedAt: $reservedAt, ')
          ..write('expiresAt: $expiresAt, ')
          ..write('paidAt: $paidAt, ')
          ..write('completedAt: $completedAt, ')
          ..write('cancelledAt: $cancelledAt, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt, ')
          ..write('deliveryAddress: $deliveryAddress, ')
          ..write('deliveryLat: $deliveryLat, ')
          ..write('deliveryLng: $deliveryLng, ')
          ..write('deliveryNotes: $deliveryNotes')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hashAll([
        id,
        businessId,
        customerId,
        customerPhone,
        customerName,
        agentId,
        courierId,
        cashierId,
        basePrice,
        finalPrice,
        commissionAmount,
        deliveryFee,
        currency,
        status,
        deliveryType,
        paymentMethod,
        qrToken,
        magicLinkToken,
        magicLinkExpires,
        reservedAt,
        expiresAt,
        paidAt,
        completedAt,
        cancelledAt,
        createdAt,
        updatedAt,
        deliveryAddress,
        deliveryLat,
        deliveryLng,
        deliveryNotes
      ]);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is Order &&
          other.id == this.id &&
          other.businessId == this.businessId &&
          other.customerId == this.customerId &&
          other.customerPhone == this.customerPhone &&
          other.customerName == this.customerName &&
          other.agentId == this.agentId &&
          other.courierId == this.courierId &&
          other.cashierId == this.cashierId &&
          other.basePrice == this.basePrice &&
          other.finalPrice == this.finalPrice &&
          other.commissionAmount == this.commissionAmount &&
          other.deliveryFee == this.deliveryFee &&
          other.currency == this.currency &&
          other.status == this.status &&
          other.deliveryType == this.deliveryType &&
          other.paymentMethod == this.paymentMethod &&
          other.qrToken == this.qrToken &&
          other.magicLinkToken == this.magicLinkToken &&
          other.magicLinkExpires == this.magicLinkExpires &&
          other.reservedAt == this.reservedAt &&
          other.expiresAt == this.expiresAt &&
          other.paidAt == this.paidAt &&
          other.completedAt == this.completedAt &&
          other.cancelledAt == this.cancelledAt &&
          other.createdAt == this.createdAt &&
          other.updatedAt == this.updatedAt &&
          other.deliveryAddress == this.deliveryAddress &&
          other.deliveryLat == this.deliveryLat &&
          other.deliveryLng == this.deliveryLng &&
          other.deliveryNotes == this.deliveryNotes);
}

class OrdersCompanion extends UpdateCompanion<Order> {
  final Value<String> id;
  final Value<String> businessId;
  final Value<String?> customerId;
  final Value<String> customerPhone;
  final Value<String?> customerName;
  final Value<String?> agentId;
  final Value<String?> courierId;
  final Value<String?> cashierId;
  final Value<int> basePrice;
  final Value<int> finalPrice;
  final Value<int> commissionAmount;
  final Value<int> deliveryFee;
  final Value<String> currency;
  final Value<String> status;
  final Value<String> deliveryType;
  final Value<String?> paymentMethod;
  final Value<String> qrToken;
  final Value<String> magicLinkToken;
  final Value<DateTime> magicLinkExpires;
  final Value<DateTime> reservedAt;
  final Value<DateTime> expiresAt;
  final Value<DateTime?> paidAt;
  final Value<DateTime?> completedAt;
  final Value<DateTime?> cancelledAt;
  final Value<DateTime> createdAt;
  final Value<DateTime> updatedAt;
  final Value<String?> deliveryAddress;
  final Value<double?> deliveryLat;
  final Value<double?> deliveryLng;
  final Value<String?> deliveryNotes;
  final Value<int> rowid;
  const OrdersCompanion({
    this.id = const Value.absent(),
    this.businessId = const Value.absent(),
    this.customerId = const Value.absent(),
    this.customerPhone = const Value.absent(),
    this.customerName = const Value.absent(),
    this.agentId = const Value.absent(),
    this.courierId = const Value.absent(),
    this.cashierId = const Value.absent(),
    this.basePrice = const Value.absent(),
    this.finalPrice = const Value.absent(),
    this.commissionAmount = const Value.absent(),
    this.deliveryFee = const Value.absent(),
    this.currency = const Value.absent(),
    this.status = const Value.absent(),
    this.deliveryType = const Value.absent(),
    this.paymentMethod = const Value.absent(),
    this.qrToken = const Value.absent(),
    this.magicLinkToken = const Value.absent(),
    this.magicLinkExpires = const Value.absent(),
    this.reservedAt = const Value.absent(),
    this.expiresAt = const Value.absent(),
    this.paidAt = const Value.absent(),
    this.completedAt = const Value.absent(),
    this.cancelledAt = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.deliveryAddress = const Value.absent(),
    this.deliveryLat = const Value.absent(),
    this.deliveryLng = const Value.absent(),
    this.deliveryNotes = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  OrdersCompanion.insert({
    required String id,
    required String businessId,
    this.customerId = const Value.absent(),
    required String customerPhone,
    this.customerName = const Value.absent(),
    this.agentId = const Value.absent(),
    this.courierId = const Value.absent(),
    this.cashierId = const Value.absent(),
    required int basePrice,
    required int finalPrice,
    required int commissionAmount,
    this.deliveryFee = const Value.absent(),
    required String currency,
    this.status = const Value.absent(),
    this.deliveryType = const Value.absent(),
    this.paymentMethod = const Value.absent(),
    required String qrToken,
    required String magicLinkToken,
    required DateTime magicLinkExpires,
    this.reservedAt = const Value.absent(),
    required DateTime expiresAt,
    this.paidAt = const Value.absent(),
    this.completedAt = const Value.absent(),
    this.cancelledAt = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.deliveryAddress = const Value.absent(),
    this.deliveryLat = const Value.absent(),
    this.deliveryLng = const Value.absent(),
    this.deliveryNotes = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        businessId = Value(businessId),
        customerPhone = Value(customerPhone),
        basePrice = Value(basePrice),
        finalPrice = Value(finalPrice),
        commissionAmount = Value(commissionAmount),
        currency = Value(currency),
        qrToken = Value(qrToken),
        magicLinkToken = Value(magicLinkToken),
        magicLinkExpires = Value(magicLinkExpires),
        expiresAt = Value(expiresAt);
  static Insertable<Order> custom({
    Expression<String>? id,
    Expression<String>? businessId,
    Expression<String>? customerId,
    Expression<String>? customerPhone,
    Expression<String>? customerName,
    Expression<String>? agentId,
    Expression<String>? courierId,
    Expression<String>? cashierId,
    Expression<int>? basePrice,
    Expression<int>? finalPrice,
    Expression<int>? commissionAmount,
    Expression<int>? deliveryFee,
    Expression<String>? currency,
    Expression<String>? status,
    Expression<String>? deliveryType,
    Expression<String>? paymentMethod,
    Expression<String>? qrToken,
    Expression<String>? magicLinkToken,
    Expression<DateTime>? magicLinkExpires,
    Expression<DateTime>? reservedAt,
    Expression<DateTime>? expiresAt,
    Expression<DateTime>? paidAt,
    Expression<DateTime>? completedAt,
    Expression<DateTime>? cancelledAt,
    Expression<DateTime>? createdAt,
    Expression<DateTime>? updatedAt,
    Expression<String>? deliveryAddress,
    Expression<double>? deliveryLat,
    Expression<double>? deliveryLng,
    Expression<String>? deliveryNotes,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (businessId != null) 'business_id': businessId,
      if (customerId != null) 'customer_id': customerId,
      if (customerPhone != null) 'customer_phone': customerPhone,
      if (customerName != null) 'customer_name': customerName,
      if (agentId != null) 'agent_id': agentId,
      if (courierId != null) 'courier_id': courierId,
      if (cashierId != null) 'cashier_id': cashierId,
      if (basePrice != null) 'base_price': basePrice,
      if (finalPrice != null) 'final_price': finalPrice,
      if (commissionAmount != null) 'commission_amount': commissionAmount,
      if (deliveryFee != null) 'delivery_fee': deliveryFee,
      if (currency != null) 'currency': currency,
      if (status != null) 'status': status,
      if (deliveryType != null) 'delivery_type': deliveryType,
      if (paymentMethod != null) 'payment_method': paymentMethod,
      if (qrToken != null) 'qr_token': qrToken,
      if (magicLinkToken != null) 'magic_link_token': magicLinkToken,
      if (magicLinkExpires != null) 'magic_link_expires': magicLinkExpires,
      if (reservedAt != null) 'reserved_at': reservedAt,
      if (expiresAt != null) 'expires_at': expiresAt,
      if (paidAt != null) 'paid_at': paidAt,
      if (completedAt != null) 'completed_at': completedAt,
      if (cancelledAt != null) 'cancelled_at': cancelledAt,
      if (createdAt != null) 'created_at': createdAt,
      if (updatedAt != null) 'updated_at': updatedAt,
      if (deliveryAddress != null) 'delivery_address': deliveryAddress,
      if (deliveryLat != null) 'delivery_lat': deliveryLat,
      if (deliveryLng != null) 'delivery_lng': deliveryLng,
      if (deliveryNotes != null) 'delivery_notes': deliveryNotes,
      if (rowid != null) 'rowid': rowid,
    });
  }

  OrdersCompanion copyWith(
      {Value<String>? id,
      Value<String>? businessId,
      Value<String?>? customerId,
      Value<String>? customerPhone,
      Value<String?>? customerName,
      Value<String?>? agentId,
      Value<String?>? courierId,
      Value<String?>? cashierId,
      Value<int>? basePrice,
      Value<int>? finalPrice,
      Value<int>? commissionAmount,
      Value<int>? deliveryFee,
      Value<String>? currency,
      Value<String>? status,
      Value<String>? deliveryType,
      Value<String?>? paymentMethod,
      Value<String>? qrToken,
      Value<String>? magicLinkToken,
      Value<DateTime>? magicLinkExpires,
      Value<DateTime>? reservedAt,
      Value<DateTime>? expiresAt,
      Value<DateTime?>? paidAt,
      Value<DateTime?>? completedAt,
      Value<DateTime?>? cancelledAt,
      Value<DateTime>? createdAt,
      Value<DateTime>? updatedAt,
      Value<String?>? deliveryAddress,
      Value<double?>? deliveryLat,
      Value<double?>? deliveryLng,
      Value<String?>? deliveryNotes,
      Value<int>? rowid}) {
    return OrdersCompanion(
      id: id ?? this.id,
      businessId: businessId ?? this.businessId,
      customerId: customerId ?? this.customerId,
      customerPhone: customerPhone ?? this.customerPhone,
      customerName: customerName ?? this.customerName,
      agentId: agentId ?? this.agentId,
      courierId: courierId ?? this.courierId,
      cashierId: cashierId ?? this.cashierId,
      basePrice: basePrice ?? this.basePrice,
      finalPrice: finalPrice ?? this.finalPrice,
      commissionAmount: commissionAmount ?? this.commissionAmount,
      deliveryFee: deliveryFee ?? this.deliveryFee,
      currency: currency ?? this.currency,
      status: status ?? this.status,
      deliveryType: deliveryType ?? this.deliveryType,
      paymentMethod: paymentMethod ?? this.paymentMethod,
      qrToken: qrToken ?? this.qrToken,
      magicLinkToken: magicLinkToken ?? this.magicLinkToken,
      magicLinkExpires: magicLinkExpires ?? this.magicLinkExpires,
      reservedAt: reservedAt ?? this.reservedAt,
      expiresAt: expiresAt ?? this.expiresAt,
      paidAt: paidAt ?? this.paidAt,
      completedAt: completedAt ?? this.completedAt,
      cancelledAt: cancelledAt ?? this.cancelledAt,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
      deliveryAddress: deliveryAddress ?? this.deliveryAddress,
      deliveryLat: deliveryLat ?? this.deliveryLat,
      deliveryLng: deliveryLng ?? this.deliveryLng,
      deliveryNotes: deliveryNotes ?? this.deliveryNotes,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (businessId.present) {
      map['business_id'] = Variable<String>(businessId.value);
    }
    if (customerId.present) {
      map['customer_id'] = Variable<String>(customerId.value);
    }
    if (customerPhone.present) {
      map['customer_phone'] = Variable<String>(customerPhone.value);
    }
    if (customerName.present) {
      map['customer_name'] = Variable<String>(customerName.value);
    }
    if (agentId.present) {
      map['agent_id'] = Variable<String>(agentId.value);
    }
    if (courierId.present) {
      map['courier_id'] = Variable<String>(courierId.value);
    }
    if (cashierId.present) {
      map['cashier_id'] = Variable<String>(cashierId.value);
    }
    if (basePrice.present) {
      map['base_price'] = Variable<int>(basePrice.value);
    }
    if (finalPrice.present) {
      map['final_price'] = Variable<int>(finalPrice.value);
    }
    if (commissionAmount.present) {
      map['commission_amount'] = Variable<int>(commissionAmount.value);
    }
    if (deliveryFee.present) {
      map['delivery_fee'] = Variable<int>(deliveryFee.value);
    }
    if (currency.present) {
      map['currency'] = Variable<String>(currency.value);
    }
    if (status.present) {
      map['status'] = Variable<String>(status.value);
    }
    if (deliveryType.present) {
      map['delivery_type'] = Variable<String>(deliveryType.value);
    }
    if (paymentMethod.present) {
      map['payment_method'] = Variable<String>(paymentMethod.value);
    }
    if (qrToken.present) {
      map['qr_token'] = Variable<String>(qrToken.value);
    }
    if (magicLinkToken.present) {
      map['magic_link_token'] = Variable<String>(magicLinkToken.value);
    }
    if (magicLinkExpires.present) {
      map['magic_link_expires'] = Variable<DateTime>(magicLinkExpires.value);
    }
    if (reservedAt.present) {
      map['reserved_at'] = Variable<DateTime>(reservedAt.value);
    }
    if (expiresAt.present) {
      map['expires_at'] = Variable<DateTime>(expiresAt.value);
    }
    if (paidAt.present) {
      map['paid_at'] = Variable<DateTime>(paidAt.value);
    }
    if (completedAt.present) {
      map['completed_at'] = Variable<DateTime>(completedAt.value);
    }
    if (cancelledAt.present) {
      map['cancelled_at'] = Variable<DateTime>(cancelledAt.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (updatedAt.present) {
      map['updated_at'] = Variable<DateTime>(updatedAt.value);
    }
    if (deliveryAddress.present) {
      map['delivery_address'] = Variable<String>(deliveryAddress.value);
    }
    if (deliveryLat.present) {
      map['delivery_lat'] = Variable<double>(deliveryLat.value);
    }
    if (deliveryLng.present) {
      map['delivery_lng'] = Variable<double>(deliveryLng.value);
    }
    if (deliveryNotes.present) {
      map['delivery_notes'] = Variable<String>(deliveryNotes.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('OrdersCompanion(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('customerId: $customerId, ')
          ..write('customerPhone: $customerPhone, ')
          ..write('customerName: $customerName, ')
          ..write('agentId: $agentId, ')
          ..write('courierId: $courierId, ')
          ..write('cashierId: $cashierId, ')
          ..write('basePrice: $basePrice, ')
          ..write('finalPrice: $finalPrice, ')
          ..write('commissionAmount: $commissionAmount, ')
          ..write('deliveryFee: $deliveryFee, ')
          ..write('currency: $currency, ')
          ..write('status: $status, ')
          ..write('deliveryType: $deliveryType, ')
          ..write('paymentMethod: $paymentMethod, ')
          ..write('qrToken: $qrToken, ')
          ..write('magicLinkToken: $magicLinkToken, ')
          ..write('magicLinkExpires: $magicLinkExpires, ')
          ..write('reservedAt: $reservedAt, ')
          ..write('expiresAt: $expiresAt, ')
          ..write('paidAt: $paidAt, ')
          ..write('completedAt: $completedAt, ')
          ..write('cancelledAt: $cancelledAt, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt, ')
          ..write('deliveryAddress: $deliveryAddress, ')
          ..write('deliveryLat: $deliveryLat, ')
          ..write('deliveryLng: $deliveryLng, ')
          ..write('deliveryNotes: $deliveryNotes, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $OrderItemsTable extends OrderItems
    with TableInfo<$OrderItemsTable, OrderItem> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $OrderItemsTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _orderIdMeta =
      const VerificationMeta('orderId');
  @override
  late final GeneratedColumn<String> orderId = GeneratedColumn<String>(
      'order_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _itemIdMeta = const VerificationMeta('itemId');
  @override
  late final GeneratedColumn<String> itemId = GeneratedColumn<String>(
      'item_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _quantityMeta =
      const VerificationMeta('quantity');
  @override
  late final GeneratedColumn<int> quantity = GeneratedColumn<int>(
      'quantity', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(1));
  static const VerificationMeta _unitPriceMeta =
      const VerificationMeta('unitPrice');
  @override
  late final GeneratedColumn<int> unitPrice = GeneratedColumn<int>(
      'unit_price', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);
  static const VerificationMeta _totalPriceMeta =
      const VerificationMeta('totalPrice');
  @override
  late final GeneratedColumn<int> totalPrice = GeneratedColumn<int>(
      'total_price', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);
  static const VerificationMeta _currencyMeta =
      const VerificationMeta('currency');
  @override
  late final GeneratedColumn<String> currency = GeneratedColumn<String>(
      'currency', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _variantSkuMeta =
      const VerificationMeta('variantSku');
  @override
  late final GeneratedColumn<String> variantSku = GeneratedColumn<String>(
      'variant_sku', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _variantNameMeta =
      const VerificationMeta('variantName');
  @override
  late final GeneratedColumn<String> variantName = GeneratedColumn<String>(
      'variant_name', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _passengerDataMeta =
      const VerificationMeta('passengerData');
  @override
  late final GeneratedColumn<String> passengerData = GeneratedColumn<String>(
      'passenger_data', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        orderId,
        itemId,
        quantity,
        unitPrice,
        totalPrice,
        currency,
        variantSku,
        variantName,
        passengerData,
        createdAt
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'order_items';
  @override
  VerificationContext validateIntegrity(Insertable<OrderItem> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('order_id')) {
      context.handle(_orderIdMeta,
          orderId.isAcceptableOrUnknown(data['order_id']!, _orderIdMeta));
    } else if (isInserting) {
      context.missing(_orderIdMeta);
    }
    if (data.containsKey('item_id')) {
      context.handle(_itemIdMeta,
          itemId.isAcceptableOrUnknown(data['item_id']!, _itemIdMeta));
    } else if (isInserting) {
      context.missing(_itemIdMeta);
    }
    if (data.containsKey('quantity')) {
      context.handle(_quantityMeta,
          quantity.isAcceptableOrUnknown(data['quantity']!, _quantityMeta));
    }
    if (data.containsKey('unit_price')) {
      context.handle(_unitPriceMeta,
          unitPrice.isAcceptableOrUnknown(data['unit_price']!, _unitPriceMeta));
    } else if (isInserting) {
      context.missing(_unitPriceMeta);
    }
    if (data.containsKey('total_price')) {
      context.handle(
          _totalPriceMeta,
          totalPrice.isAcceptableOrUnknown(
              data['total_price']!, _totalPriceMeta));
    } else if (isInserting) {
      context.missing(_totalPriceMeta);
    }
    if (data.containsKey('currency')) {
      context.handle(_currencyMeta,
          currency.isAcceptableOrUnknown(data['currency']!, _currencyMeta));
    } else if (isInserting) {
      context.missing(_currencyMeta);
    }
    if (data.containsKey('variant_sku')) {
      context.handle(
          _variantSkuMeta,
          variantSku.isAcceptableOrUnknown(
              data['variant_sku']!, _variantSkuMeta));
    }
    if (data.containsKey('variant_name')) {
      context.handle(
          _variantNameMeta,
          variantName.isAcceptableOrUnknown(
              data['variant_name']!, _variantNameMeta));
    }
    if (data.containsKey('passenger_data')) {
      context.handle(
          _passengerDataMeta,
          passengerData.isAcceptableOrUnknown(
              data['passenger_data']!, _passengerDataMeta));
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  OrderItem map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return OrderItem(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      orderId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}order_id'])!,
      itemId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}item_id'])!,
      quantity: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}quantity'])!,
      unitPrice: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}unit_price'])!,
      totalPrice: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}total_price'])!,
      currency: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}currency'])!,
      variantSku: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}variant_sku']),
      variantName: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}variant_name']),
      passengerData: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}passenger_data']),
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
    );
  }

  @override
  $OrderItemsTable createAlias(String alias) {
    return $OrderItemsTable(attachedDatabase, alias);
  }
}

class OrderItem extends DataClass implements Insertable<OrderItem> {
  final String id;
  final String orderId;
  final String itemId;
  final int quantity;
  final int unitPrice;
  final int totalPrice;
  final String currency;
  final String? variantSku;
  final String? variantName;
  final String? passengerData;
  final DateTime createdAt;
  const OrderItem(
      {required this.id,
      required this.orderId,
      required this.itemId,
      required this.quantity,
      required this.unitPrice,
      required this.totalPrice,
      required this.currency,
      this.variantSku,
      this.variantName,
      this.passengerData,
      required this.createdAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['order_id'] = Variable<String>(orderId);
    map['item_id'] = Variable<String>(itemId);
    map['quantity'] = Variable<int>(quantity);
    map['unit_price'] = Variable<int>(unitPrice);
    map['total_price'] = Variable<int>(totalPrice);
    map['currency'] = Variable<String>(currency);
    if (!nullToAbsent || variantSku != null) {
      map['variant_sku'] = Variable<String>(variantSku);
    }
    if (!nullToAbsent || variantName != null) {
      map['variant_name'] = Variable<String>(variantName);
    }
    if (!nullToAbsent || passengerData != null) {
      map['passenger_data'] = Variable<String>(passengerData);
    }
    map['created_at'] = Variable<DateTime>(createdAt);
    return map;
  }

  OrderItemsCompanion toCompanion(bool nullToAbsent) {
    return OrderItemsCompanion(
      id: Value(id),
      orderId: Value(orderId),
      itemId: Value(itemId),
      quantity: Value(quantity),
      unitPrice: Value(unitPrice),
      totalPrice: Value(totalPrice),
      currency: Value(currency),
      variantSku: variantSku == null && nullToAbsent
          ? const Value.absent()
          : Value(variantSku),
      variantName: variantName == null && nullToAbsent
          ? const Value.absent()
          : Value(variantName),
      passengerData: passengerData == null && nullToAbsent
          ? const Value.absent()
          : Value(passengerData),
      createdAt: Value(createdAt),
    );
  }

  factory OrderItem.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return OrderItem(
      id: serializer.fromJson<String>(json['id']),
      orderId: serializer.fromJson<String>(json['orderId']),
      itemId: serializer.fromJson<String>(json['itemId']),
      quantity: serializer.fromJson<int>(json['quantity']),
      unitPrice: serializer.fromJson<int>(json['unitPrice']),
      totalPrice: serializer.fromJson<int>(json['totalPrice']),
      currency: serializer.fromJson<String>(json['currency']),
      variantSku: serializer.fromJson<String?>(json['variantSku']),
      variantName: serializer.fromJson<String?>(json['variantName']),
      passengerData: serializer.fromJson<String?>(json['passengerData']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'orderId': serializer.toJson<String>(orderId),
      'itemId': serializer.toJson<String>(itemId),
      'quantity': serializer.toJson<int>(quantity),
      'unitPrice': serializer.toJson<int>(unitPrice),
      'totalPrice': serializer.toJson<int>(totalPrice),
      'currency': serializer.toJson<String>(currency),
      'variantSku': serializer.toJson<String?>(variantSku),
      'variantName': serializer.toJson<String?>(variantName),
      'passengerData': serializer.toJson<String?>(passengerData),
      'createdAt': serializer.toJson<DateTime>(createdAt),
    };
  }

  OrderItem copyWith(
          {String? id,
          String? orderId,
          String? itemId,
          int? quantity,
          int? unitPrice,
          int? totalPrice,
          String? currency,
          Value<String?> variantSku = const Value.absent(),
          Value<String?> variantName = const Value.absent(),
          Value<String?> passengerData = const Value.absent(),
          DateTime? createdAt}) =>
      OrderItem(
        id: id ?? this.id,
        orderId: orderId ?? this.orderId,
        itemId: itemId ?? this.itemId,
        quantity: quantity ?? this.quantity,
        unitPrice: unitPrice ?? this.unitPrice,
        totalPrice: totalPrice ?? this.totalPrice,
        currency: currency ?? this.currency,
        variantSku: variantSku.present ? variantSku.value : this.variantSku,
        variantName: variantName.present ? variantName.value : this.variantName,
        passengerData:
            passengerData.present ? passengerData.value : this.passengerData,
        createdAt: createdAt ?? this.createdAt,
      );
  OrderItem copyWithCompanion(OrderItemsCompanion data) {
    return OrderItem(
      id: data.id.present ? data.id.value : this.id,
      orderId: data.orderId.present ? data.orderId.value : this.orderId,
      itemId: data.itemId.present ? data.itemId.value : this.itemId,
      quantity: data.quantity.present ? data.quantity.value : this.quantity,
      unitPrice: data.unitPrice.present ? data.unitPrice.value : this.unitPrice,
      totalPrice:
          data.totalPrice.present ? data.totalPrice.value : this.totalPrice,
      currency: data.currency.present ? data.currency.value : this.currency,
      variantSku:
          data.variantSku.present ? data.variantSku.value : this.variantSku,
      variantName:
          data.variantName.present ? data.variantName.value : this.variantName,
      passengerData: data.passengerData.present
          ? data.passengerData.value
          : this.passengerData,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('OrderItem(')
          ..write('id: $id, ')
          ..write('orderId: $orderId, ')
          ..write('itemId: $itemId, ')
          ..write('quantity: $quantity, ')
          ..write('unitPrice: $unitPrice, ')
          ..write('totalPrice: $totalPrice, ')
          ..write('currency: $currency, ')
          ..write('variantSku: $variantSku, ')
          ..write('variantName: $variantName, ')
          ..write('passengerData: $passengerData, ')
          ..write('createdAt: $createdAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(id, orderId, itemId, quantity, unitPrice,
      totalPrice, currency, variantSku, variantName, passengerData, createdAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is OrderItem &&
          other.id == this.id &&
          other.orderId == this.orderId &&
          other.itemId == this.itemId &&
          other.quantity == this.quantity &&
          other.unitPrice == this.unitPrice &&
          other.totalPrice == this.totalPrice &&
          other.currency == this.currency &&
          other.variantSku == this.variantSku &&
          other.variantName == this.variantName &&
          other.passengerData == this.passengerData &&
          other.createdAt == this.createdAt);
}

class OrderItemsCompanion extends UpdateCompanion<OrderItem> {
  final Value<String> id;
  final Value<String> orderId;
  final Value<String> itemId;
  final Value<int> quantity;
  final Value<int> unitPrice;
  final Value<int> totalPrice;
  final Value<String> currency;
  final Value<String?> variantSku;
  final Value<String?> variantName;
  final Value<String?> passengerData;
  final Value<DateTime> createdAt;
  final Value<int> rowid;
  const OrderItemsCompanion({
    this.id = const Value.absent(),
    this.orderId = const Value.absent(),
    this.itemId = const Value.absent(),
    this.quantity = const Value.absent(),
    this.unitPrice = const Value.absent(),
    this.totalPrice = const Value.absent(),
    this.currency = const Value.absent(),
    this.variantSku = const Value.absent(),
    this.variantName = const Value.absent(),
    this.passengerData = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  OrderItemsCompanion.insert({
    required String id,
    required String orderId,
    required String itemId,
    this.quantity = const Value.absent(),
    required int unitPrice,
    required int totalPrice,
    required String currency,
    this.variantSku = const Value.absent(),
    this.variantName = const Value.absent(),
    this.passengerData = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        orderId = Value(orderId),
        itemId = Value(itemId),
        unitPrice = Value(unitPrice),
        totalPrice = Value(totalPrice),
        currency = Value(currency);
  static Insertable<OrderItem> custom({
    Expression<String>? id,
    Expression<String>? orderId,
    Expression<String>? itemId,
    Expression<int>? quantity,
    Expression<int>? unitPrice,
    Expression<int>? totalPrice,
    Expression<String>? currency,
    Expression<String>? variantSku,
    Expression<String>? variantName,
    Expression<String>? passengerData,
    Expression<DateTime>? createdAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (orderId != null) 'order_id': orderId,
      if (itemId != null) 'item_id': itemId,
      if (quantity != null) 'quantity': quantity,
      if (unitPrice != null) 'unit_price': unitPrice,
      if (totalPrice != null) 'total_price': totalPrice,
      if (currency != null) 'currency': currency,
      if (variantSku != null) 'variant_sku': variantSku,
      if (variantName != null) 'variant_name': variantName,
      if (passengerData != null) 'passenger_data': passengerData,
      if (createdAt != null) 'created_at': createdAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  OrderItemsCompanion copyWith(
      {Value<String>? id,
      Value<String>? orderId,
      Value<String>? itemId,
      Value<int>? quantity,
      Value<int>? unitPrice,
      Value<int>? totalPrice,
      Value<String>? currency,
      Value<String?>? variantSku,
      Value<String?>? variantName,
      Value<String?>? passengerData,
      Value<DateTime>? createdAt,
      Value<int>? rowid}) {
    return OrderItemsCompanion(
      id: id ?? this.id,
      orderId: orderId ?? this.orderId,
      itemId: itemId ?? this.itemId,
      quantity: quantity ?? this.quantity,
      unitPrice: unitPrice ?? this.unitPrice,
      totalPrice: totalPrice ?? this.totalPrice,
      currency: currency ?? this.currency,
      variantSku: variantSku ?? this.variantSku,
      variantName: variantName ?? this.variantName,
      passengerData: passengerData ?? this.passengerData,
      createdAt: createdAt ?? this.createdAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (orderId.present) {
      map['order_id'] = Variable<String>(orderId.value);
    }
    if (itemId.present) {
      map['item_id'] = Variable<String>(itemId.value);
    }
    if (quantity.present) {
      map['quantity'] = Variable<int>(quantity.value);
    }
    if (unitPrice.present) {
      map['unit_price'] = Variable<int>(unitPrice.value);
    }
    if (totalPrice.present) {
      map['total_price'] = Variable<int>(totalPrice.value);
    }
    if (currency.present) {
      map['currency'] = Variable<String>(currency.value);
    }
    if (variantSku.present) {
      map['variant_sku'] = Variable<String>(variantSku.value);
    }
    if (variantName.present) {
      map['variant_name'] = Variable<String>(variantName.value);
    }
    if (passengerData.present) {
      map['passenger_data'] = Variable<String>(passengerData.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('OrderItemsCompanion(')
          ..write('id: $id, ')
          ..write('orderId: $orderId, ')
          ..write('itemId: $itemId, ')
          ..write('quantity: $quantity, ')
          ..write('unitPrice: $unitPrice, ')
          ..write('totalPrice: $totalPrice, ')
          ..write('currency: $currency, ')
          ..write('variantSku: $variantSku, ')
          ..write('variantName: $variantName, ')
          ..write('passengerData: $passengerData, ')
          ..write('createdAt: $createdAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $OrderEventsTable extends OrderEvents
    with TableInfo<$OrderEventsTable, OrderEvent> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $OrderEventsTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _orderIdMeta =
      const VerificationMeta('orderId');
  @override
  late final GeneratedColumn<String> orderId = GeneratedColumn<String>(
      'order_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _businessIdMeta =
      const VerificationMeta('businessId');
  @override
  late final GeneratedColumn<String> businessId = GeneratedColumn<String>(
      'business_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _fromStatusMeta =
      const VerificationMeta('fromStatus');
  @override
  late final GeneratedColumn<String> fromStatus = GeneratedColumn<String>(
      'from_status', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _toStatusMeta =
      const VerificationMeta('toStatus');
  @override
  late final GeneratedColumn<String> toStatus = GeneratedColumn<String>(
      'to_status', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _actorIdMeta =
      const VerificationMeta('actorId');
  @override
  late final GeneratedColumn<String> actorId = GeneratedColumn<String>(
      'actor_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _actorRoleMeta =
      const VerificationMeta('actorRole');
  @override
  late final GeneratedColumn<String> actorRole = GeneratedColumn<String>(
      'actor_role', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _noteMeta = const VerificationMeta('note');
  @override
  late final GeneratedColumn<String> note = GeneratedColumn<String>(
      'note', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _metadataMeta =
      const VerificationMeta('metadata');
  @override
  late final GeneratedColumn<String> metadata = GeneratedColumn<String>(
      'metadata', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _deviceTimestampMeta =
      const VerificationMeta('deviceTimestamp');
  @override
  late final GeneratedColumn<DateTime> deviceTimestamp =
      GeneratedColumn<DateTime>('device_timestamp', aliasedName, false,
          type: DriftSqlType.dateTime, requiredDuringInsert: true);
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        orderId,
        businessId,
        fromStatus,
        toStatus,
        actorId,
        actorRole,
        note,
        metadata,
        deviceTimestamp,
        createdAt
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'order_events';
  @override
  VerificationContext validateIntegrity(Insertable<OrderEvent> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('order_id')) {
      context.handle(_orderIdMeta,
          orderId.isAcceptableOrUnknown(data['order_id']!, _orderIdMeta));
    } else if (isInserting) {
      context.missing(_orderIdMeta);
    }
    if (data.containsKey('business_id')) {
      context.handle(
          _businessIdMeta,
          businessId.isAcceptableOrUnknown(
              data['business_id']!, _businessIdMeta));
    } else if (isInserting) {
      context.missing(_businessIdMeta);
    }
    if (data.containsKey('from_status')) {
      context.handle(
          _fromStatusMeta,
          fromStatus.isAcceptableOrUnknown(
              data['from_status']!, _fromStatusMeta));
    }
    if (data.containsKey('to_status')) {
      context.handle(_toStatusMeta,
          toStatus.isAcceptableOrUnknown(data['to_status']!, _toStatusMeta));
    } else if (isInserting) {
      context.missing(_toStatusMeta);
    }
    if (data.containsKey('actor_id')) {
      context.handle(_actorIdMeta,
          actorId.isAcceptableOrUnknown(data['actor_id']!, _actorIdMeta));
    } else if (isInserting) {
      context.missing(_actorIdMeta);
    }
    if (data.containsKey('actor_role')) {
      context.handle(_actorRoleMeta,
          actorRole.isAcceptableOrUnknown(data['actor_role']!, _actorRoleMeta));
    } else if (isInserting) {
      context.missing(_actorRoleMeta);
    }
    if (data.containsKey('note')) {
      context.handle(
          _noteMeta, note.isAcceptableOrUnknown(data['note']!, _noteMeta));
    }
    if (data.containsKey('metadata')) {
      context.handle(_metadataMeta,
          metadata.isAcceptableOrUnknown(data['metadata']!, _metadataMeta));
    }
    if (data.containsKey('device_timestamp')) {
      context.handle(
          _deviceTimestampMeta,
          deviceTimestamp.isAcceptableOrUnknown(
              data['device_timestamp']!, _deviceTimestampMeta));
    } else if (isInserting) {
      context.missing(_deviceTimestampMeta);
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  OrderEvent map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return OrderEvent(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      orderId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}order_id'])!,
      businessId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}business_id'])!,
      fromStatus: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}from_status']),
      toStatus: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}to_status'])!,
      actorId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}actor_id'])!,
      actorRole: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}actor_role'])!,
      note: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}note']),
      metadata: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}metadata']),
      deviceTimestamp: attachedDatabase.typeMapping.read(
          DriftSqlType.dateTime, data['${effectivePrefix}device_timestamp'])!,
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
    );
  }

  @override
  $OrderEventsTable createAlias(String alias) {
    return $OrderEventsTable(attachedDatabase, alias);
  }
}

class OrderEvent extends DataClass implements Insertable<OrderEvent> {
  final String id;
  final String orderId;
  final String businessId;
  final String? fromStatus;
  final String toStatus;
  final String actorId;
  final String actorRole;
  final String? note;
  final String? metadata;
  final DateTime deviceTimestamp;
  final DateTime createdAt;
  const OrderEvent(
      {required this.id,
      required this.orderId,
      required this.businessId,
      this.fromStatus,
      required this.toStatus,
      required this.actorId,
      required this.actorRole,
      this.note,
      this.metadata,
      required this.deviceTimestamp,
      required this.createdAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['order_id'] = Variable<String>(orderId);
    map['business_id'] = Variable<String>(businessId);
    if (!nullToAbsent || fromStatus != null) {
      map['from_status'] = Variable<String>(fromStatus);
    }
    map['to_status'] = Variable<String>(toStatus);
    map['actor_id'] = Variable<String>(actorId);
    map['actor_role'] = Variable<String>(actorRole);
    if (!nullToAbsent || note != null) {
      map['note'] = Variable<String>(note);
    }
    if (!nullToAbsent || metadata != null) {
      map['metadata'] = Variable<String>(metadata);
    }
    map['device_timestamp'] = Variable<DateTime>(deviceTimestamp);
    map['created_at'] = Variable<DateTime>(createdAt);
    return map;
  }

  OrderEventsCompanion toCompanion(bool nullToAbsent) {
    return OrderEventsCompanion(
      id: Value(id),
      orderId: Value(orderId),
      businessId: Value(businessId),
      fromStatus: fromStatus == null && nullToAbsent
          ? const Value.absent()
          : Value(fromStatus),
      toStatus: Value(toStatus),
      actorId: Value(actorId),
      actorRole: Value(actorRole),
      note: note == null && nullToAbsent ? const Value.absent() : Value(note),
      metadata: metadata == null && nullToAbsent
          ? const Value.absent()
          : Value(metadata),
      deviceTimestamp: Value(deviceTimestamp),
      createdAt: Value(createdAt),
    );
  }

  factory OrderEvent.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return OrderEvent(
      id: serializer.fromJson<String>(json['id']),
      orderId: serializer.fromJson<String>(json['orderId']),
      businessId: serializer.fromJson<String>(json['businessId']),
      fromStatus: serializer.fromJson<String?>(json['fromStatus']),
      toStatus: serializer.fromJson<String>(json['toStatus']),
      actorId: serializer.fromJson<String>(json['actorId']),
      actorRole: serializer.fromJson<String>(json['actorRole']),
      note: serializer.fromJson<String?>(json['note']),
      metadata: serializer.fromJson<String?>(json['metadata']),
      deviceTimestamp: serializer.fromJson<DateTime>(json['deviceTimestamp']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'orderId': serializer.toJson<String>(orderId),
      'businessId': serializer.toJson<String>(businessId),
      'fromStatus': serializer.toJson<String?>(fromStatus),
      'toStatus': serializer.toJson<String>(toStatus),
      'actorId': serializer.toJson<String>(actorId),
      'actorRole': serializer.toJson<String>(actorRole),
      'note': serializer.toJson<String?>(note),
      'metadata': serializer.toJson<String?>(metadata),
      'deviceTimestamp': serializer.toJson<DateTime>(deviceTimestamp),
      'createdAt': serializer.toJson<DateTime>(createdAt),
    };
  }

  OrderEvent copyWith(
          {String? id,
          String? orderId,
          String? businessId,
          Value<String?> fromStatus = const Value.absent(),
          String? toStatus,
          String? actorId,
          String? actorRole,
          Value<String?> note = const Value.absent(),
          Value<String?> metadata = const Value.absent(),
          DateTime? deviceTimestamp,
          DateTime? createdAt}) =>
      OrderEvent(
        id: id ?? this.id,
        orderId: orderId ?? this.orderId,
        businessId: businessId ?? this.businessId,
        fromStatus: fromStatus.present ? fromStatus.value : this.fromStatus,
        toStatus: toStatus ?? this.toStatus,
        actorId: actorId ?? this.actorId,
        actorRole: actorRole ?? this.actorRole,
        note: note.present ? note.value : this.note,
        metadata: metadata.present ? metadata.value : this.metadata,
        deviceTimestamp: deviceTimestamp ?? this.deviceTimestamp,
        createdAt: createdAt ?? this.createdAt,
      );
  OrderEvent copyWithCompanion(OrderEventsCompanion data) {
    return OrderEvent(
      id: data.id.present ? data.id.value : this.id,
      orderId: data.orderId.present ? data.orderId.value : this.orderId,
      businessId:
          data.businessId.present ? data.businessId.value : this.businessId,
      fromStatus:
          data.fromStatus.present ? data.fromStatus.value : this.fromStatus,
      toStatus: data.toStatus.present ? data.toStatus.value : this.toStatus,
      actorId: data.actorId.present ? data.actorId.value : this.actorId,
      actorRole: data.actorRole.present ? data.actorRole.value : this.actorRole,
      note: data.note.present ? data.note.value : this.note,
      metadata: data.metadata.present ? data.metadata.value : this.metadata,
      deviceTimestamp: data.deviceTimestamp.present
          ? data.deviceTimestamp.value
          : this.deviceTimestamp,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('OrderEvent(')
          ..write('id: $id, ')
          ..write('orderId: $orderId, ')
          ..write('businessId: $businessId, ')
          ..write('fromStatus: $fromStatus, ')
          ..write('toStatus: $toStatus, ')
          ..write('actorId: $actorId, ')
          ..write('actorRole: $actorRole, ')
          ..write('note: $note, ')
          ..write('metadata: $metadata, ')
          ..write('deviceTimestamp: $deviceTimestamp, ')
          ..write('createdAt: $createdAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(id, orderId, businessId, fromStatus, toStatus,
      actorId, actorRole, note, metadata, deviceTimestamp, createdAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is OrderEvent &&
          other.id == this.id &&
          other.orderId == this.orderId &&
          other.businessId == this.businessId &&
          other.fromStatus == this.fromStatus &&
          other.toStatus == this.toStatus &&
          other.actorId == this.actorId &&
          other.actorRole == this.actorRole &&
          other.note == this.note &&
          other.metadata == this.metadata &&
          other.deviceTimestamp == this.deviceTimestamp &&
          other.createdAt == this.createdAt);
}

class OrderEventsCompanion extends UpdateCompanion<OrderEvent> {
  final Value<String> id;
  final Value<String> orderId;
  final Value<String> businessId;
  final Value<String?> fromStatus;
  final Value<String> toStatus;
  final Value<String> actorId;
  final Value<String> actorRole;
  final Value<String?> note;
  final Value<String?> metadata;
  final Value<DateTime> deviceTimestamp;
  final Value<DateTime> createdAt;
  final Value<int> rowid;
  const OrderEventsCompanion({
    this.id = const Value.absent(),
    this.orderId = const Value.absent(),
    this.businessId = const Value.absent(),
    this.fromStatus = const Value.absent(),
    this.toStatus = const Value.absent(),
    this.actorId = const Value.absent(),
    this.actorRole = const Value.absent(),
    this.note = const Value.absent(),
    this.metadata = const Value.absent(),
    this.deviceTimestamp = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  OrderEventsCompanion.insert({
    required String id,
    required String orderId,
    required String businessId,
    this.fromStatus = const Value.absent(),
    required String toStatus,
    required String actorId,
    required String actorRole,
    this.note = const Value.absent(),
    this.metadata = const Value.absent(),
    required DateTime deviceTimestamp,
    this.createdAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        orderId = Value(orderId),
        businessId = Value(businessId),
        toStatus = Value(toStatus),
        actorId = Value(actorId),
        actorRole = Value(actorRole),
        deviceTimestamp = Value(deviceTimestamp);
  static Insertable<OrderEvent> custom({
    Expression<String>? id,
    Expression<String>? orderId,
    Expression<String>? businessId,
    Expression<String>? fromStatus,
    Expression<String>? toStatus,
    Expression<String>? actorId,
    Expression<String>? actorRole,
    Expression<String>? note,
    Expression<String>? metadata,
    Expression<DateTime>? deviceTimestamp,
    Expression<DateTime>? createdAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (orderId != null) 'order_id': orderId,
      if (businessId != null) 'business_id': businessId,
      if (fromStatus != null) 'from_status': fromStatus,
      if (toStatus != null) 'to_status': toStatus,
      if (actorId != null) 'actor_id': actorId,
      if (actorRole != null) 'actor_role': actorRole,
      if (note != null) 'note': note,
      if (metadata != null) 'metadata': metadata,
      if (deviceTimestamp != null) 'device_timestamp': deviceTimestamp,
      if (createdAt != null) 'created_at': createdAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  OrderEventsCompanion copyWith(
      {Value<String>? id,
      Value<String>? orderId,
      Value<String>? businessId,
      Value<String?>? fromStatus,
      Value<String>? toStatus,
      Value<String>? actorId,
      Value<String>? actorRole,
      Value<String?>? note,
      Value<String?>? metadata,
      Value<DateTime>? deviceTimestamp,
      Value<DateTime>? createdAt,
      Value<int>? rowid}) {
    return OrderEventsCompanion(
      id: id ?? this.id,
      orderId: orderId ?? this.orderId,
      businessId: businessId ?? this.businessId,
      fromStatus: fromStatus ?? this.fromStatus,
      toStatus: toStatus ?? this.toStatus,
      actorId: actorId ?? this.actorId,
      actorRole: actorRole ?? this.actorRole,
      note: note ?? this.note,
      metadata: metadata ?? this.metadata,
      deviceTimestamp: deviceTimestamp ?? this.deviceTimestamp,
      createdAt: createdAt ?? this.createdAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (orderId.present) {
      map['order_id'] = Variable<String>(orderId.value);
    }
    if (businessId.present) {
      map['business_id'] = Variable<String>(businessId.value);
    }
    if (fromStatus.present) {
      map['from_status'] = Variable<String>(fromStatus.value);
    }
    if (toStatus.present) {
      map['to_status'] = Variable<String>(toStatus.value);
    }
    if (actorId.present) {
      map['actor_id'] = Variable<String>(actorId.value);
    }
    if (actorRole.present) {
      map['actor_role'] = Variable<String>(actorRole.value);
    }
    if (note.present) {
      map['note'] = Variable<String>(note.value);
    }
    if (metadata.present) {
      map['metadata'] = Variable<String>(metadata.value);
    }
    if (deviceTimestamp.present) {
      map['device_timestamp'] = Variable<DateTime>(deviceTimestamp.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('OrderEventsCompanion(')
          ..write('id: $id, ')
          ..write('orderId: $orderId, ')
          ..write('businessId: $businessId, ')
          ..write('fromStatus: $fromStatus, ')
          ..write('toStatus: $toStatus, ')
          ..write('actorId: $actorId, ')
          ..write('actorRole: $actorRole, ')
          ..write('note: $note, ')
          ..write('metadata: $metadata, ')
          ..write('deviceTimestamp: $deviceTimestamp, ')
          ..write('createdAt: $createdAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $WalletsTable extends Wallets with TableInfo<$WalletsTable, Wallet> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $WalletsTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _businessIdMeta =
      const VerificationMeta('businessId');
  @override
  late final GeneratedColumn<String> businessId = GeneratedColumn<String>(
      'business_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _userIdMeta = const VerificationMeta('userId');
  @override
  late final GeneratedColumn<String> userId = GeneratedColumn<String>(
      'user_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _typeMeta = const VerificationMeta('type');
  @override
  late final GeneratedColumn<String> type = GeneratedColumn<String>(
      'type', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _currencyMeta =
      const VerificationMeta('currency');
  @override
  late final GeneratedColumn<String> currency = GeneratedColumn<String>(
      'currency', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _balanceMeta =
      const VerificationMeta('balance');
  @override
  late final GeneratedColumn<int> balance = GeneratedColumn<int>(
      'balance', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));
  static const VerificationMeta _heldBalanceMeta =
      const VerificationMeta('heldBalance');
  @override
  late final GeneratedColumn<int> heldBalance = GeneratedColumn<int>(
      'held_balance', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _updatedAtMeta =
      const VerificationMeta('updatedAt');
  @override
  late final GeneratedColumn<DateTime> updatedAt = GeneratedColumn<DateTime>(
      'updated_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        businessId,
        userId,
        type,
        currency,
        balance,
        heldBalance,
        createdAt,
        updatedAt
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'wallets';
  @override
  VerificationContext validateIntegrity(Insertable<Wallet> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('business_id')) {
      context.handle(
          _businessIdMeta,
          businessId.isAcceptableOrUnknown(
              data['business_id']!, _businessIdMeta));
    } else if (isInserting) {
      context.missing(_businessIdMeta);
    }
    if (data.containsKey('user_id')) {
      context.handle(_userIdMeta,
          userId.isAcceptableOrUnknown(data['user_id']!, _userIdMeta));
    } else if (isInserting) {
      context.missing(_userIdMeta);
    }
    if (data.containsKey('type')) {
      context.handle(
          _typeMeta, type.isAcceptableOrUnknown(data['type']!, _typeMeta));
    } else if (isInserting) {
      context.missing(_typeMeta);
    }
    if (data.containsKey('currency')) {
      context.handle(_currencyMeta,
          currency.isAcceptableOrUnknown(data['currency']!, _currencyMeta));
    } else if (isInserting) {
      context.missing(_currencyMeta);
    }
    if (data.containsKey('balance')) {
      context.handle(_balanceMeta,
          balance.isAcceptableOrUnknown(data['balance']!, _balanceMeta));
    }
    if (data.containsKey('held_balance')) {
      context.handle(
          _heldBalanceMeta,
          heldBalance.isAcceptableOrUnknown(
              data['held_balance']!, _heldBalanceMeta));
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    if (data.containsKey('updated_at')) {
      context.handle(_updatedAtMeta,
          updatedAt.isAcceptableOrUnknown(data['updated_at']!, _updatedAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  Wallet map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return Wallet(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      businessId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}business_id'])!,
      userId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}user_id'])!,
      type: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}type'])!,
      currency: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}currency'])!,
      balance: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}balance'])!,
      heldBalance: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}held_balance'])!,
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
      updatedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}updated_at'])!,
    );
  }

  @override
  $WalletsTable createAlias(String alias) {
    return $WalletsTable(attachedDatabase, alias);
  }
}

class Wallet extends DataClass implements Insertable<Wallet> {
  final String id;
  final String businessId;
  final String userId;
  final String type;
  final String currency;
  final int balance;
  final int heldBalance;
  final DateTime createdAt;
  final DateTime updatedAt;
  const Wallet(
      {required this.id,
      required this.businessId,
      required this.userId,
      required this.type,
      required this.currency,
      required this.balance,
      required this.heldBalance,
      required this.createdAt,
      required this.updatedAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['business_id'] = Variable<String>(businessId);
    map['user_id'] = Variable<String>(userId);
    map['type'] = Variable<String>(type);
    map['currency'] = Variable<String>(currency);
    map['balance'] = Variable<int>(balance);
    map['held_balance'] = Variable<int>(heldBalance);
    map['created_at'] = Variable<DateTime>(createdAt);
    map['updated_at'] = Variable<DateTime>(updatedAt);
    return map;
  }

  WalletsCompanion toCompanion(bool nullToAbsent) {
    return WalletsCompanion(
      id: Value(id),
      businessId: Value(businessId),
      userId: Value(userId),
      type: Value(type),
      currency: Value(currency),
      balance: Value(balance),
      heldBalance: Value(heldBalance),
      createdAt: Value(createdAt),
      updatedAt: Value(updatedAt),
    );
  }

  factory Wallet.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return Wallet(
      id: serializer.fromJson<String>(json['id']),
      businessId: serializer.fromJson<String>(json['businessId']),
      userId: serializer.fromJson<String>(json['userId']),
      type: serializer.fromJson<String>(json['type']),
      currency: serializer.fromJson<String>(json['currency']),
      balance: serializer.fromJson<int>(json['balance']),
      heldBalance: serializer.fromJson<int>(json['heldBalance']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
      updatedAt: serializer.fromJson<DateTime>(json['updatedAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'businessId': serializer.toJson<String>(businessId),
      'userId': serializer.toJson<String>(userId),
      'type': serializer.toJson<String>(type),
      'currency': serializer.toJson<String>(currency),
      'balance': serializer.toJson<int>(balance),
      'heldBalance': serializer.toJson<int>(heldBalance),
      'createdAt': serializer.toJson<DateTime>(createdAt),
      'updatedAt': serializer.toJson<DateTime>(updatedAt),
    };
  }

  Wallet copyWith(
          {String? id,
          String? businessId,
          String? userId,
          String? type,
          String? currency,
          int? balance,
          int? heldBalance,
          DateTime? createdAt,
          DateTime? updatedAt}) =>
      Wallet(
        id: id ?? this.id,
        businessId: businessId ?? this.businessId,
        userId: userId ?? this.userId,
        type: type ?? this.type,
        currency: currency ?? this.currency,
        balance: balance ?? this.balance,
        heldBalance: heldBalance ?? this.heldBalance,
        createdAt: createdAt ?? this.createdAt,
        updatedAt: updatedAt ?? this.updatedAt,
      );
  Wallet copyWithCompanion(WalletsCompanion data) {
    return Wallet(
      id: data.id.present ? data.id.value : this.id,
      businessId:
          data.businessId.present ? data.businessId.value : this.businessId,
      userId: data.userId.present ? data.userId.value : this.userId,
      type: data.type.present ? data.type.value : this.type,
      currency: data.currency.present ? data.currency.value : this.currency,
      balance: data.balance.present ? data.balance.value : this.balance,
      heldBalance:
          data.heldBalance.present ? data.heldBalance.value : this.heldBalance,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
      updatedAt: data.updatedAt.present ? data.updatedAt.value : this.updatedAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('Wallet(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('userId: $userId, ')
          ..write('type: $type, ')
          ..write('currency: $currency, ')
          ..write('balance: $balance, ')
          ..write('heldBalance: $heldBalance, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(id, businessId, userId, type, currency,
      balance, heldBalance, createdAt, updatedAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is Wallet &&
          other.id == this.id &&
          other.businessId == this.businessId &&
          other.userId == this.userId &&
          other.type == this.type &&
          other.currency == this.currency &&
          other.balance == this.balance &&
          other.heldBalance == this.heldBalance &&
          other.createdAt == this.createdAt &&
          other.updatedAt == this.updatedAt);
}

class WalletsCompanion extends UpdateCompanion<Wallet> {
  final Value<String> id;
  final Value<String> businessId;
  final Value<String> userId;
  final Value<String> type;
  final Value<String> currency;
  final Value<int> balance;
  final Value<int> heldBalance;
  final Value<DateTime> createdAt;
  final Value<DateTime> updatedAt;
  final Value<int> rowid;
  const WalletsCompanion({
    this.id = const Value.absent(),
    this.businessId = const Value.absent(),
    this.userId = const Value.absent(),
    this.type = const Value.absent(),
    this.currency = const Value.absent(),
    this.balance = const Value.absent(),
    this.heldBalance = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  WalletsCompanion.insert({
    required String id,
    required String businessId,
    required String userId,
    required String type,
    required String currency,
    this.balance = const Value.absent(),
    this.heldBalance = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        businessId = Value(businessId),
        userId = Value(userId),
        type = Value(type),
        currency = Value(currency);
  static Insertable<Wallet> custom({
    Expression<String>? id,
    Expression<String>? businessId,
    Expression<String>? userId,
    Expression<String>? type,
    Expression<String>? currency,
    Expression<int>? balance,
    Expression<int>? heldBalance,
    Expression<DateTime>? createdAt,
    Expression<DateTime>? updatedAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (businessId != null) 'business_id': businessId,
      if (userId != null) 'user_id': userId,
      if (type != null) 'type': type,
      if (currency != null) 'currency': currency,
      if (balance != null) 'balance': balance,
      if (heldBalance != null) 'held_balance': heldBalance,
      if (createdAt != null) 'created_at': createdAt,
      if (updatedAt != null) 'updated_at': updatedAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  WalletsCompanion copyWith(
      {Value<String>? id,
      Value<String>? businessId,
      Value<String>? userId,
      Value<String>? type,
      Value<String>? currency,
      Value<int>? balance,
      Value<int>? heldBalance,
      Value<DateTime>? createdAt,
      Value<DateTime>? updatedAt,
      Value<int>? rowid}) {
    return WalletsCompanion(
      id: id ?? this.id,
      businessId: businessId ?? this.businessId,
      userId: userId ?? this.userId,
      type: type ?? this.type,
      currency: currency ?? this.currency,
      balance: balance ?? this.balance,
      heldBalance: heldBalance ?? this.heldBalance,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (businessId.present) {
      map['business_id'] = Variable<String>(businessId.value);
    }
    if (userId.present) {
      map['user_id'] = Variable<String>(userId.value);
    }
    if (type.present) {
      map['type'] = Variable<String>(type.value);
    }
    if (currency.present) {
      map['currency'] = Variable<String>(currency.value);
    }
    if (balance.present) {
      map['balance'] = Variable<int>(balance.value);
    }
    if (heldBalance.present) {
      map['held_balance'] = Variable<int>(heldBalance.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (updatedAt.present) {
      map['updated_at'] = Variable<DateTime>(updatedAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('WalletsCompanion(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('userId: $userId, ')
          ..write('type: $type, ')
          ..write('currency: $currency, ')
          ..write('balance: $balance, ')
          ..write('heldBalance: $heldBalance, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $WalletTransactionsTable extends WalletTransactions
    with TableInfo<$WalletTransactionsTable, WalletTransaction> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $WalletTransactionsTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _walletIdMeta =
      const VerificationMeta('walletId');
  @override
  late final GeneratedColumn<String> walletId = GeneratedColumn<String>(
      'wallet_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _businessIdMeta =
      const VerificationMeta('businessId');
  @override
  late final GeneratedColumn<String> businessId = GeneratedColumn<String>(
      'business_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _userIdMeta = const VerificationMeta('userId');
  @override
  late final GeneratedColumn<String> userId = GeneratedColumn<String>(
      'user_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _typeMeta = const VerificationMeta('type');
  @override
  late final GeneratedColumn<String> type = GeneratedColumn<String>(
      'type', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _currencyMeta =
      const VerificationMeta('currency');
  @override
  late final GeneratedColumn<String> currency = GeneratedColumn<String>(
      'currency', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _amountMeta = const VerificationMeta('amount');
  @override
  late final GeneratedColumn<int> amount = GeneratedColumn<int>(
      'amount', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);
  static const VerificationMeta _balanceAfterMeta =
      const VerificationMeta('balanceAfter');
  @override
  late final GeneratedColumn<int> balanceAfter = GeneratedColumn<int>(
      'balance_after', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);
  static const VerificationMeta _reasonMeta = const VerificationMeta('reason');
  @override
  late final GeneratedColumn<String> reason = GeneratedColumn<String>(
      'reason', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _referenceIdMeta =
      const VerificationMeta('referenceId');
  @override
  late final GeneratedColumn<String> referenceId = GeneratedColumn<String>(
      'reference_id', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _referenceTypeMeta =
      const VerificationMeta('referenceType');
  @override
  late final GeneratedColumn<String> referenceType = GeneratedColumn<String>(
      'reference_type', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _idempotencyKeyMeta =
      const VerificationMeta('idempotencyKey');
  @override
  late final GeneratedColumn<String> idempotencyKey = GeneratedColumn<String>(
      'idempotency_key', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        walletId,
        businessId,
        userId,
        type,
        currency,
        amount,
        balanceAfter,
        reason,
        referenceId,
        referenceType,
        idempotencyKey,
        createdAt
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'wallet_transactions';
  @override
  VerificationContext validateIntegrity(Insertable<WalletTransaction> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('wallet_id')) {
      context.handle(_walletIdMeta,
          walletId.isAcceptableOrUnknown(data['wallet_id']!, _walletIdMeta));
    } else if (isInserting) {
      context.missing(_walletIdMeta);
    }
    if (data.containsKey('business_id')) {
      context.handle(
          _businessIdMeta,
          businessId.isAcceptableOrUnknown(
              data['business_id']!, _businessIdMeta));
    } else if (isInserting) {
      context.missing(_businessIdMeta);
    }
    if (data.containsKey('user_id')) {
      context.handle(_userIdMeta,
          userId.isAcceptableOrUnknown(data['user_id']!, _userIdMeta));
    } else if (isInserting) {
      context.missing(_userIdMeta);
    }
    if (data.containsKey('type')) {
      context.handle(
          _typeMeta, type.isAcceptableOrUnknown(data['type']!, _typeMeta));
    } else if (isInserting) {
      context.missing(_typeMeta);
    }
    if (data.containsKey('currency')) {
      context.handle(_currencyMeta,
          currency.isAcceptableOrUnknown(data['currency']!, _currencyMeta));
    } else if (isInserting) {
      context.missing(_currencyMeta);
    }
    if (data.containsKey('amount')) {
      context.handle(_amountMeta,
          amount.isAcceptableOrUnknown(data['amount']!, _amountMeta));
    } else if (isInserting) {
      context.missing(_amountMeta);
    }
    if (data.containsKey('balance_after')) {
      context.handle(
          _balanceAfterMeta,
          balanceAfter.isAcceptableOrUnknown(
              data['balance_after']!, _balanceAfterMeta));
    } else if (isInserting) {
      context.missing(_balanceAfterMeta);
    }
    if (data.containsKey('reason')) {
      context.handle(_reasonMeta,
          reason.isAcceptableOrUnknown(data['reason']!, _reasonMeta));
    } else if (isInserting) {
      context.missing(_reasonMeta);
    }
    if (data.containsKey('reference_id')) {
      context.handle(
          _referenceIdMeta,
          referenceId.isAcceptableOrUnknown(
              data['reference_id']!, _referenceIdMeta));
    }
    if (data.containsKey('reference_type')) {
      context.handle(
          _referenceTypeMeta,
          referenceType.isAcceptableOrUnknown(
              data['reference_type']!, _referenceTypeMeta));
    }
    if (data.containsKey('idempotency_key')) {
      context.handle(
          _idempotencyKeyMeta,
          idempotencyKey.isAcceptableOrUnknown(
              data['idempotency_key']!, _idempotencyKeyMeta));
    } else if (isInserting) {
      context.missing(_idempotencyKeyMeta);
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  WalletTransaction map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return WalletTransaction(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      walletId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}wallet_id'])!,
      businessId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}business_id'])!,
      userId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}user_id'])!,
      type: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}type'])!,
      currency: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}currency'])!,
      amount: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}amount'])!,
      balanceAfter: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}balance_after'])!,
      reason: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}reason'])!,
      referenceId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}reference_id']),
      referenceType: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}reference_type']),
      idempotencyKey: attachedDatabase.typeMapping.read(
          DriftSqlType.string, data['${effectivePrefix}idempotency_key'])!,
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
    );
  }

  @override
  $WalletTransactionsTable createAlias(String alias) {
    return $WalletTransactionsTable(attachedDatabase, alias);
  }
}

class WalletTransaction extends DataClass
    implements Insertable<WalletTransaction> {
  final String id;
  final String walletId;
  final String businessId;
  final String userId;
  final String type;
  final String currency;
  final int amount;
  final int balanceAfter;
  final String reason;
  final String? referenceId;
  final String? referenceType;
  final String idempotencyKey;
  final DateTime createdAt;
  const WalletTransaction(
      {required this.id,
      required this.walletId,
      required this.businessId,
      required this.userId,
      required this.type,
      required this.currency,
      required this.amount,
      required this.balanceAfter,
      required this.reason,
      this.referenceId,
      this.referenceType,
      required this.idempotencyKey,
      required this.createdAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['wallet_id'] = Variable<String>(walletId);
    map['business_id'] = Variable<String>(businessId);
    map['user_id'] = Variable<String>(userId);
    map['type'] = Variable<String>(type);
    map['currency'] = Variable<String>(currency);
    map['amount'] = Variable<int>(amount);
    map['balance_after'] = Variable<int>(balanceAfter);
    map['reason'] = Variable<String>(reason);
    if (!nullToAbsent || referenceId != null) {
      map['reference_id'] = Variable<String>(referenceId);
    }
    if (!nullToAbsent || referenceType != null) {
      map['reference_type'] = Variable<String>(referenceType);
    }
    map['idempotency_key'] = Variable<String>(idempotencyKey);
    map['created_at'] = Variable<DateTime>(createdAt);
    return map;
  }

  WalletTransactionsCompanion toCompanion(bool nullToAbsent) {
    return WalletTransactionsCompanion(
      id: Value(id),
      walletId: Value(walletId),
      businessId: Value(businessId),
      userId: Value(userId),
      type: Value(type),
      currency: Value(currency),
      amount: Value(amount),
      balanceAfter: Value(balanceAfter),
      reason: Value(reason),
      referenceId: referenceId == null && nullToAbsent
          ? const Value.absent()
          : Value(referenceId),
      referenceType: referenceType == null && nullToAbsent
          ? const Value.absent()
          : Value(referenceType),
      idempotencyKey: Value(idempotencyKey),
      createdAt: Value(createdAt),
    );
  }

  factory WalletTransaction.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return WalletTransaction(
      id: serializer.fromJson<String>(json['id']),
      walletId: serializer.fromJson<String>(json['walletId']),
      businessId: serializer.fromJson<String>(json['businessId']),
      userId: serializer.fromJson<String>(json['userId']),
      type: serializer.fromJson<String>(json['type']),
      currency: serializer.fromJson<String>(json['currency']),
      amount: serializer.fromJson<int>(json['amount']),
      balanceAfter: serializer.fromJson<int>(json['balanceAfter']),
      reason: serializer.fromJson<String>(json['reason']),
      referenceId: serializer.fromJson<String?>(json['referenceId']),
      referenceType: serializer.fromJson<String?>(json['referenceType']),
      idempotencyKey: serializer.fromJson<String>(json['idempotencyKey']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'walletId': serializer.toJson<String>(walletId),
      'businessId': serializer.toJson<String>(businessId),
      'userId': serializer.toJson<String>(userId),
      'type': serializer.toJson<String>(type),
      'currency': serializer.toJson<String>(currency),
      'amount': serializer.toJson<int>(amount),
      'balanceAfter': serializer.toJson<int>(balanceAfter),
      'reason': serializer.toJson<String>(reason),
      'referenceId': serializer.toJson<String?>(referenceId),
      'referenceType': serializer.toJson<String?>(referenceType),
      'idempotencyKey': serializer.toJson<String>(idempotencyKey),
      'createdAt': serializer.toJson<DateTime>(createdAt),
    };
  }

  WalletTransaction copyWith(
          {String? id,
          String? walletId,
          String? businessId,
          String? userId,
          String? type,
          String? currency,
          int? amount,
          int? balanceAfter,
          String? reason,
          Value<String?> referenceId = const Value.absent(),
          Value<String?> referenceType = const Value.absent(),
          String? idempotencyKey,
          DateTime? createdAt}) =>
      WalletTransaction(
        id: id ?? this.id,
        walletId: walletId ?? this.walletId,
        businessId: businessId ?? this.businessId,
        userId: userId ?? this.userId,
        type: type ?? this.type,
        currency: currency ?? this.currency,
        amount: amount ?? this.amount,
        balanceAfter: balanceAfter ?? this.balanceAfter,
        reason: reason ?? this.reason,
        referenceId: referenceId.present ? referenceId.value : this.referenceId,
        referenceType:
            referenceType.present ? referenceType.value : this.referenceType,
        idempotencyKey: idempotencyKey ?? this.idempotencyKey,
        createdAt: createdAt ?? this.createdAt,
      );
  WalletTransaction copyWithCompanion(WalletTransactionsCompanion data) {
    return WalletTransaction(
      id: data.id.present ? data.id.value : this.id,
      walletId: data.walletId.present ? data.walletId.value : this.walletId,
      businessId:
          data.businessId.present ? data.businessId.value : this.businessId,
      userId: data.userId.present ? data.userId.value : this.userId,
      type: data.type.present ? data.type.value : this.type,
      currency: data.currency.present ? data.currency.value : this.currency,
      amount: data.amount.present ? data.amount.value : this.amount,
      balanceAfter: data.balanceAfter.present
          ? data.balanceAfter.value
          : this.balanceAfter,
      reason: data.reason.present ? data.reason.value : this.reason,
      referenceId:
          data.referenceId.present ? data.referenceId.value : this.referenceId,
      referenceType: data.referenceType.present
          ? data.referenceType.value
          : this.referenceType,
      idempotencyKey: data.idempotencyKey.present
          ? data.idempotencyKey.value
          : this.idempotencyKey,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('WalletTransaction(')
          ..write('id: $id, ')
          ..write('walletId: $walletId, ')
          ..write('businessId: $businessId, ')
          ..write('userId: $userId, ')
          ..write('type: $type, ')
          ..write('currency: $currency, ')
          ..write('amount: $amount, ')
          ..write('balanceAfter: $balanceAfter, ')
          ..write('reason: $reason, ')
          ..write('referenceId: $referenceId, ')
          ..write('referenceType: $referenceType, ')
          ..write('idempotencyKey: $idempotencyKey, ')
          ..write('createdAt: $createdAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(
      id,
      walletId,
      businessId,
      userId,
      type,
      currency,
      amount,
      balanceAfter,
      reason,
      referenceId,
      referenceType,
      idempotencyKey,
      createdAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is WalletTransaction &&
          other.id == this.id &&
          other.walletId == this.walletId &&
          other.businessId == this.businessId &&
          other.userId == this.userId &&
          other.type == this.type &&
          other.currency == this.currency &&
          other.amount == this.amount &&
          other.balanceAfter == this.balanceAfter &&
          other.reason == this.reason &&
          other.referenceId == this.referenceId &&
          other.referenceType == this.referenceType &&
          other.idempotencyKey == this.idempotencyKey &&
          other.createdAt == this.createdAt);
}

class WalletTransactionsCompanion extends UpdateCompanion<WalletTransaction> {
  final Value<String> id;
  final Value<String> walletId;
  final Value<String> businessId;
  final Value<String> userId;
  final Value<String> type;
  final Value<String> currency;
  final Value<int> amount;
  final Value<int> balanceAfter;
  final Value<String> reason;
  final Value<String?> referenceId;
  final Value<String?> referenceType;
  final Value<String> idempotencyKey;
  final Value<DateTime> createdAt;
  final Value<int> rowid;
  const WalletTransactionsCompanion({
    this.id = const Value.absent(),
    this.walletId = const Value.absent(),
    this.businessId = const Value.absent(),
    this.userId = const Value.absent(),
    this.type = const Value.absent(),
    this.currency = const Value.absent(),
    this.amount = const Value.absent(),
    this.balanceAfter = const Value.absent(),
    this.reason = const Value.absent(),
    this.referenceId = const Value.absent(),
    this.referenceType = const Value.absent(),
    this.idempotencyKey = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  WalletTransactionsCompanion.insert({
    required String id,
    required String walletId,
    required String businessId,
    required String userId,
    required String type,
    required String currency,
    required int amount,
    required int balanceAfter,
    required String reason,
    this.referenceId = const Value.absent(),
    this.referenceType = const Value.absent(),
    required String idempotencyKey,
    this.createdAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        walletId = Value(walletId),
        businessId = Value(businessId),
        userId = Value(userId),
        type = Value(type),
        currency = Value(currency),
        amount = Value(amount),
        balanceAfter = Value(balanceAfter),
        reason = Value(reason),
        idempotencyKey = Value(idempotencyKey);
  static Insertable<WalletTransaction> custom({
    Expression<String>? id,
    Expression<String>? walletId,
    Expression<String>? businessId,
    Expression<String>? userId,
    Expression<String>? type,
    Expression<String>? currency,
    Expression<int>? amount,
    Expression<int>? balanceAfter,
    Expression<String>? reason,
    Expression<String>? referenceId,
    Expression<String>? referenceType,
    Expression<String>? idempotencyKey,
    Expression<DateTime>? createdAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (walletId != null) 'wallet_id': walletId,
      if (businessId != null) 'business_id': businessId,
      if (userId != null) 'user_id': userId,
      if (type != null) 'type': type,
      if (currency != null) 'currency': currency,
      if (amount != null) 'amount': amount,
      if (balanceAfter != null) 'balance_after': balanceAfter,
      if (reason != null) 'reason': reason,
      if (referenceId != null) 'reference_id': referenceId,
      if (referenceType != null) 'reference_type': referenceType,
      if (idempotencyKey != null) 'idempotency_key': idempotencyKey,
      if (createdAt != null) 'created_at': createdAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  WalletTransactionsCompanion copyWith(
      {Value<String>? id,
      Value<String>? walletId,
      Value<String>? businessId,
      Value<String>? userId,
      Value<String>? type,
      Value<String>? currency,
      Value<int>? amount,
      Value<int>? balanceAfter,
      Value<String>? reason,
      Value<String?>? referenceId,
      Value<String?>? referenceType,
      Value<String>? idempotencyKey,
      Value<DateTime>? createdAt,
      Value<int>? rowid}) {
    return WalletTransactionsCompanion(
      id: id ?? this.id,
      walletId: walletId ?? this.walletId,
      businessId: businessId ?? this.businessId,
      userId: userId ?? this.userId,
      type: type ?? this.type,
      currency: currency ?? this.currency,
      amount: amount ?? this.amount,
      balanceAfter: balanceAfter ?? this.balanceAfter,
      reason: reason ?? this.reason,
      referenceId: referenceId ?? this.referenceId,
      referenceType: referenceType ?? this.referenceType,
      idempotencyKey: idempotencyKey ?? this.idempotencyKey,
      createdAt: createdAt ?? this.createdAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (walletId.present) {
      map['wallet_id'] = Variable<String>(walletId.value);
    }
    if (businessId.present) {
      map['business_id'] = Variable<String>(businessId.value);
    }
    if (userId.present) {
      map['user_id'] = Variable<String>(userId.value);
    }
    if (type.present) {
      map['type'] = Variable<String>(type.value);
    }
    if (currency.present) {
      map['currency'] = Variable<String>(currency.value);
    }
    if (amount.present) {
      map['amount'] = Variable<int>(amount.value);
    }
    if (balanceAfter.present) {
      map['balance_after'] = Variable<int>(balanceAfter.value);
    }
    if (reason.present) {
      map['reason'] = Variable<String>(reason.value);
    }
    if (referenceId.present) {
      map['reference_id'] = Variable<String>(referenceId.value);
    }
    if (referenceType.present) {
      map['reference_type'] = Variable<String>(referenceType.value);
    }
    if (idempotencyKey.present) {
      map['idempotency_key'] = Variable<String>(idempotencyKey.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('WalletTransactionsCompanion(')
          ..write('id: $id, ')
          ..write('walletId: $walletId, ')
          ..write('businessId: $businessId, ')
          ..write('userId: $userId, ')
          ..write('type: $type, ')
          ..write('currency: $currency, ')
          ..write('amount: $amount, ')
          ..write('balanceAfter: $balanceAfter, ')
          ..write('reason: $reason, ')
          ..write('referenceId: $referenceId, ')
          ..write('referenceType: $referenceType, ')
          ..write('idempotencyKey: $idempotencyKey, ')
          ..write('createdAt: $createdAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $SettlementsTable extends Settlements
    with TableInfo<$SettlementsTable, Settlement> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $SettlementsTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _businessIdMeta =
      const VerificationMeta('businessId');
  @override
  late final GeneratedColumn<String> businessId = GeneratedColumn<String>(
      'business_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _requesterIdMeta =
      const VerificationMeta('requesterId');
  @override
  late final GeneratedColumn<String> requesterId = GeneratedColumn<String>(
      'requester_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _confirmerIdMeta =
      const VerificationMeta('confirmerId');
  @override
  late final GeneratedColumn<String> confirmerId = GeneratedColumn<String>(
      'confirmer_id', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _walletIdMeta =
      const VerificationMeta('walletId');
  @override
  late final GeneratedColumn<String> walletId = GeneratedColumn<String>(
      'wallet_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _amountMeta = const VerificationMeta('amount');
  @override
  late final GeneratedColumn<int> amount = GeneratedColumn<int>(
      'amount', aliasedName, false,
      type: DriftSqlType.int, requiredDuringInsert: true);
  static const VerificationMeta _currencyMeta =
      const VerificationMeta('currency');
  @override
  late final GeneratedColumn<String> currency = GeneratedColumn<String>(
      'currency', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _methodMeta = const VerificationMeta('method');
  @override
  late final GeneratedColumn<String> method = GeneratedColumn<String>(
      'method', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _statusMeta = const VerificationMeta('status');
  @override
  late final GeneratedColumn<String> status = GeneratedColumn<String>(
      'status', aliasedName, false,
      type: DriftSqlType.string,
      requiredDuringInsert: false,
      defaultValue: const Constant('REQUESTED'));
  static const VerificationMeta _evidenceUrlMeta =
      const VerificationMeta('evidenceUrl');
  @override
  late final GeneratedColumn<String> evidenceUrl = GeneratedColumn<String>(
      'evidence_url', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _confirmerNoteMeta =
      const VerificationMeta('confirmerNote');
  @override
  late final GeneratedColumn<String> confirmerNote = GeneratedColumn<String>(
      'confirmer_note', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _requestedAtMeta =
      const VerificationMeta('requestedAt');
  @override
  late final GeneratedColumn<DateTime> requestedAt = GeneratedColumn<DateTime>(
      'requested_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _markedPaidAtMeta =
      const VerificationMeta('markedPaidAt');
  @override
  late final GeneratedColumn<DateTime> markedPaidAt = GeneratedColumn<DateTime>(
      'marked_paid_at', aliasedName, true,
      type: DriftSqlType.dateTime, requiredDuringInsert: false);
  static const VerificationMeta _confirmedAtMeta =
      const VerificationMeta('confirmedAt');
  @override
  late final GeneratedColumn<DateTime> confirmedAt = GeneratedColumn<DateTime>(
      'confirmed_at', aliasedName, true,
      type: DriftSqlType.dateTime, requiredDuringInsert: false);
  static const VerificationMeta _cancelledAtMeta =
      const VerificationMeta('cancelledAt');
  @override
  late final GeneratedColumn<DateTime> cancelledAt = GeneratedColumn<DateTime>(
      'cancelled_at', aliasedName, true,
      type: DriftSqlType.dateTime, requiredDuringInsert: false);
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _updatedAtMeta =
      const VerificationMeta('updatedAt');
  @override
  late final GeneratedColumn<DateTime> updatedAt = GeneratedColumn<DateTime>(
      'updated_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        businessId,
        requesterId,
        confirmerId,
        walletId,
        amount,
        currency,
        method,
        status,
        evidenceUrl,
        confirmerNote,
        requestedAt,
        markedPaidAt,
        confirmedAt,
        cancelledAt,
        createdAt,
        updatedAt
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'settlements';
  @override
  VerificationContext validateIntegrity(Insertable<Settlement> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('business_id')) {
      context.handle(
          _businessIdMeta,
          businessId.isAcceptableOrUnknown(
              data['business_id']!, _businessIdMeta));
    } else if (isInserting) {
      context.missing(_businessIdMeta);
    }
    if (data.containsKey('requester_id')) {
      context.handle(
          _requesterIdMeta,
          requesterId.isAcceptableOrUnknown(
              data['requester_id']!, _requesterIdMeta));
    } else if (isInserting) {
      context.missing(_requesterIdMeta);
    }
    if (data.containsKey('confirmer_id')) {
      context.handle(
          _confirmerIdMeta,
          confirmerId.isAcceptableOrUnknown(
              data['confirmer_id']!, _confirmerIdMeta));
    }
    if (data.containsKey('wallet_id')) {
      context.handle(_walletIdMeta,
          walletId.isAcceptableOrUnknown(data['wallet_id']!, _walletIdMeta));
    } else if (isInserting) {
      context.missing(_walletIdMeta);
    }
    if (data.containsKey('amount')) {
      context.handle(_amountMeta,
          amount.isAcceptableOrUnknown(data['amount']!, _amountMeta));
    } else if (isInserting) {
      context.missing(_amountMeta);
    }
    if (data.containsKey('currency')) {
      context.handle(_currencyMeta,
          currency.isAcceptableOrUnknown(data['currency']!, _currencyMeta));
    } else if (isInserting) {
      context.missing(_currencyMeta);
    }
    if (data.containsKey('method')) {
      context.handle(_methodMeta,
          method.isAcceptableOrUnknown(data['method']!, _methodMeta));
    } else if (isInserting) {
      context.missing(_methodMeta);
    }
    if (data.containsKey('status')) {
      context.handle(_statusMeta,
          status.isAcceptableOrUnknown(data['status']!, _statusMeta));
    }
    if (data.containsKey('evidence_url')) {
      context.handle(
          _evidenceUrlMeta,
          evidenceUrl.isAcceptableOrUnknown(
              data['evidence_url']!, _evidenceUrlMeta));
    }
    if (data.containsKey('confirmer_note')) {
      context.handle(
          _confirmerNoteMeta,
          confirmerNote.isAcceptableOrUnknown(
              data['confirmer_note']!, _confirmerNoteMeta));
    }
    if (data.containsKey('requested_at')) {
      context.handle(
          _requestedAtMeta,
          requestedAt.isAcceptableOrUnknown(
              data['requested_at']!, _requestedAtMeta));
    }
    if (data.containsKey('marked_paid_at')) {
      context.handle(
          _markedPaidAtMeta,
          markedPaidAt.isAcceptableOrUnknown(
              data['marked_paid_at']!, _markedPaidAtMeta));
    }
    if (data.containsKey('confirmed_at')) {
      context.handle(
          _confirmedAtMeta,
          confirmedAt.isAcceptableOrUnknown(
              data['confirmed_at']!, _confirmedAtMeta));
    }
    if (data.containsKey('cancelled_at')) {
      context.handle(
          _cancelledAtMeta,
          cancelledAt.isAcceptableOrUnknown(
              data['cancelled_at']!, _cancelledAtMeta));
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    if (data.containsKey('updated_at')) {
      context.handle(_updatedAtMeta,
          updatedAt.isAcceptableOrUnknown(data['updated_at']!, _updatedAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  Settlement map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return Settlement(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      businessId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}business_id'])!,
      requesterId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}requester_id'])!,
      confirmerId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}confirmer_id']),
      walletId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}wallet_id'])!,
      amount: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}amount'])!,
      currency: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}currency'])!,
      method: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}method'])!,
      status: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}status'])!,
      evidenceUrl: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}evidence_url']),
      confirmerNote: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}confirmer_note']),
      requestedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}requested_at'])!,
      markedPaidAt: attachedDatabase.typeMapping.read(
          DriftSqlType.dateTime, data['${effectivePrefix}marked_paid_at']),
      confirmedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}confirmed_at']),
      cancelledAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}cancelled_at']),
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
      updatedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}updated_at'])!,
    );
  }

  @override
  $SettlementsTable createAlias(String alias) {
    return $SettlementsTable(attachedDatabase, alias);
  }
}

class Settlement extends DataClass implements Insertable<Settlement> {
  final String id;
  final String businessId;
  final String requesterId;
  final String? confirmerId;
  final String walletId;
  final int amount;
  final String currency;
  final String method;
  final String status;
  final String? evidenceUrl;
  final String? confirmerNote;
  final DateTime requestedAt;
  final DateTime? markedPaidAt;
  final DateTime? confirmedAt;
  final DateTime? cancelledAt;
  final DateTime createdAt;
  final DateTime updatedAt;
  const Settlement(
      {required this.id,
      required this.businessId,
      required this.requesterId,
      this.confirmerId,
      required this.walletId,
      required this.amount,
      required this.currency,
      required this.method,
      required this.status,
      this.evidenceUrl,
      this.confirmerNote,
      required this.requestedAt,
      this.markedPaidAt,
      this.confirmedAt,
      this.cancelledAt,
      required this.createdAt,
      required this.updatedAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['business_id'] = Variable<String>(businessId);
    map['requester_id'] = Variable<String>(requesterId);
    if (!nullToAbsent || confirmerId != null) {
      map['confirmer_id'] = Variable<String>(confirmerId);
    }
    map['wallet_id'] = Variable<String>(walletId);
    map['amount'] = Variable<int>(amount);
    map['currency'] = Variable<String>(currency);
    map['method'] = Variable<String>(method);
    map['status'] = Variable<String>(status);
    if (!nullToAbsent || evidenceUrl != null) {
      map['evidence_url'] = Variable<String>(evidenceUrl);
    }
    if (!nullToAbsent || confirmerNote != null) {
      map['confirmer_note'] = Variable<String>(confirmerNote);
    }
    map['requested_at'] = Variable<DateTime>(requestedAt);
    if (!nullToAbsent || markedPaidAt != null) {
      map['marked_paid_at'] = Variable<DateTime>(markedPaidAt);
    }
    if (!nullToAbsent || confirmedAt != null) {
      map['confirmed_at'] = Variable<DateTime>(confirmedAt);
    }
    if (!nullToAbsent || cancelledAt != null) {
      map['cancelled_at'] = Variable<DateTime>(cancelledAt);
    }
    map['created_at'] = Variable<DateTime>(createdAt);
    map['updated_at'] = Variable<DateTime>(updatedAt);
    return map;
  }

  SettlementsCompanion toCompanion(bool nullToAbsent) {
    return SettlementsCompanion(
      id: Value(id),
      businessId: Value(businessId),
      requesterId: Value(requesterId),
      confirmerId: confirmerId == null && nullToAbsent
          ? const Value.absent()
          : Value(confirmerId),
      walletId: Value(walletId),
      amount: Value(amount),
      currency: Value(currency),
      method: Value(method),
      status: Value(status),
      evidenceUrl: evidenceUrl == null && nullToAbsent
          ? const Value.absent()
          : Value(evidenceUrl),
      confirmerNote: confirmerNote == null && nullToAbsent
          ? const Value.absent()
          : Value(confirmerNote),
      requestedAt: Value(requestedAt),
      markedPaidAt: markedPaidAt == null && nullToAbsent
          ? const Value.absent()
          : Value(markedPaidAt),
      confirmedAt: confirmedAt == null && nullToAbsent
          ? const Value.absent()
          : Value(confirmedAt),
      cancelledAt: cancelledAt == null && nullToAbsent
          ? const Value.absent()
          : Value(cancelledAt),
      createdAt: Value(createdAt),
      updatedAt: Value(updatedAt),
    );
  }

  factory Settlement.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return Settlement(
      id: serializer.fromJson<String>(json['id']),
      businessId: serializer.fromJson<String>(json['businessId']),
      requesterId: serializer.fromJson<String>(json['requesterId']),
      confirmerId: serializer.fromJson<String?>(json['confirmerId']),
      walletId: serializer.fromJson<String>(json['walletId']),
      amount: serializer.fromJson<int>(json['amount']),
      currency: serializer.fromJson<String>(json['currency']),
      method: serializer.fromJson<String>(json['method']),
      status: serializer.fromJson<String>(json['status']),
      evidenceUrl: serializer.fromJson<String?>(json['evidenceUrl']),
      confirmerNote: serializer.fromJson<String?>(json['confirmerNote']),
      requestedAt: serializer.fromJson<DateTime>(json['requestedAt']),
      markedPaidAt: serializer.fromJson<DateTime?>(json['markedPaidAt']),
      confirmedAt: serializer.fromJson<DateTime?>(json['confirmedAt']),
      cancelledAt: serializer.fromJson<DateTime?>(json['cancelledAt']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
      updatedAt: serializer.fromJson<DateTime>(json['updatedAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'businessId': serializer.toJson<String>(businessId),
      'requesterId': serializer.toJson<String>(requesterId),
      'confirmerId': serializer.toJson<String?>(confirmerId),
      'walletId': serializer.toJson<String>(walletId),
      'amount': serializer.toJson<int>(amount),
      'currency': serializer.toJson<String>(currency),
      'method': serializer.toJson<String>(method),
      'status': serializer.toJson<String>(status),
      'evidenceUrl': serializer.toJson<String?>(evidenceUrl),
      'confirmerNote': serializer.toJson<String?>(confirmerNote),
      'requestedAt': serializer.toJson<DateTime>(requestedAt),
      'markedPaidAt': serializer.toJson<DateTime?>(markedPaidAt),
      'confirmedAt': serializer.toJson<DateTime?>(confirmedAt),
      'cancelledAt': serializer.toJson<DateTime?>(cancelledAt),
      'createdAt': serializer.toJson<DateTime>(createdAt),
      'updatedAt': serializer.toJson<DateTime>(updatedAt),
    };
  }

  Settlement copyWith(
          {String? id,
          String? businessId,
          String? requesterId,
          Value<String?> confirmerId = const Value.absent(),
          String? walletId,
          int? amount,
          String? currency,
          String? method,
          String? status,
          Value<String?> evidenceUrl = const Value.absent(),
          Value<String?> confirmerNote = const Value.absent(),
          DateTime? requestedAt,
          Value<DateTime?> markedPaidAt = const Value.absent(),
          Value<DateTime?> confirmedAt = const Value.absent(),
          Value<DateTime?> cancelledAt = const Value.absent(),
          DateTime? createdAt,
          DateTime? updatedAt}) =>
      Settlement(
        id: id ?? this.id,
        businessId: businessId ?? this.businessId,
        requesterId: requesterId ?? this.requesterId,
        confirmerId: confirmerId.present ? confirmerId.value : this.confirmerId,
        walletId: walletId ?? this.walletId,
        amount: amount ?? this.amount,
        currency: currency ?? this.currency,
        method: method ?? this.method,
        status: status ?? this.status,
        evidenceUrl: evidenceUrl.present ? evidenceUrl.value : this.evidenceUrl,
        confirmerNote:
            confirmerNote.present ? confirmerNote.value : this.confirmerNote,
        requestedAt: requestedAt ?? this.requestedAt,
        markedPaidAt:
            markedPaidAt.present ? markedPaidAt.value : this.markedPaidAt,
        confirmedAt: confirmedAt.present ? confirmedAt.value : this.confirmedAt,
        cancelledAt: cancelledAt.present ? cancelledAt.value : this.cancelledAt,
        createdAt: createdAt ?? this.createdAt,
        updatedAt: updatedAt ?? this.updatedAt,
      );
  Settlement copyWithCompanion(SettlementsCompanion data) {
    return Settlement(
      id: data.id.present ? data.id.value : this.id,
      businessId:
          data.businessId.present ? data.businessId.value : this.businessId,
      requesterId:
          data.requesterId.present ? data.requesterId.value : this.requesterId,
      confirmerId:
          data.confirmerId.present ? data.confirmerId.value : this.confirmerId,
      walletId: data.walletId.present ? data.walletId.value : this.walletId,
      amount: data.amount.present ? data.amount.value : this.amount,
      currency: data.currency.present ? data.currency.value : this.currency,
      method: data.method.present ? data.method.value : this.method,
      status: data.status.present ? data.status.value : this.status,
      evidenceUrl:
          data.evidenceUrl.present ? data.evidenceUrl.value : this.evidenceUrl,
      confirmerNote: data.confirmerNote.present
          ? data.confirmerNote.value
          : this.confirmerNote,
      requestedAt:
          data.requestedAt.present ? data.requestedAt.value : this.requestedAt,
      markedPaidAt: data.markedPaidAt.present
          ? data.markedPaidAt.value
          : this.markedPaidAt,
      confirmedAt:
          data.confirmedAt.present ? data.confirmedAt.value : this.confirmedAt,
      cancelledAt:
          data.cancelledAt.present ? data.cancelledAt.value : this.cancelledAt,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
      updatedAt: data.updatedAt.present ? data.updatedAt.value : this.updatedAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('Settlement(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('requesterId: $requesterId, ')
          ..write('confirmerId: $confirmerId, ')
          ..write('walletId: $walletId, ')
          ..write('amount: $amount, ')
          ..write('currency: $currency, ')
          ..write('method: $method, ')
          ..write('status: $status, ')
          ..write('evidenceUrl: $evidenceUrl, ')
          ..write('confirmerNote: $confirmerNote, ')
          ..write('requestedAt: $requestedAt, ')
          ..write('markedPaidAt: $markedPaidAt, ')
          ..write('confirmedAt: $confirmedAt, ')
          ..write('cancelledAt: $cancelledAt, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(
      id,
      businessId,
      requesterId,
      confirmerId,
      walletId,
      amount,
      currency,
      method,
      status,
      evidenceUrl,
      confirmerNote,
      requestedAt,
      markedPaidAt,
      confirmedAt,
      cancelledAt,
      createdAt,
      updatedAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is Settlement &&
          other.id == this.id &&
          other.businessId == this.businessId &&
          other.requesterId == this.requesterId &&
          other.confirmerId == this.confirmerId &&
          other.walletId == this.walletId &&
          other.amount == this.amount &&
          other.currency == this.currency &&
          other.method == this.method &&
          other.status == this.status &&
          other.evidenceUrl == this.evidenceUrl &&
          other.confirmerNote == this.confirmerNote &&
          other.requestedAt == this.requestedAt &&
          other.markedPaidAt == this.markedPaidAt &&
          other.confirmedAt == this.confirmedAt &&
          other.cancelledAt == this.cancelledAt &&
          other.createdAt == this.createdAt &&
          other.updatedAt == this.updatedAt);
}

class SettlementsCompanion extends UpdateCompanion<Settlement> {
  final Value<String> id;
  final Value<String> businessId;
  final Value<String> requesterId;
  final Value<String?> confirmerId;
  final Value<String> walletId;
  final Value<int> amount;
  final Value<String> currency;
  final Value<String> method;
  final Value<String> status;
  final Value<String?> evidenceUrl;
  final Value<String?> confirmerNote;
  final Value<DateTime> requestedAt;
  final Value<DateTime?> markedPaidAt;
  final Value<DateTime?> confirmedAt;
  final Value<DateTime?> cancelledAt;
  final Value<DateTime> createdAt;
  final Value<DateTime> updatedAt;
  final Value<int> rowid;
  const SettlementsCompanion({
    this.id = const Value.absent(),
    this.businessId = const Value.absent(),
    this.requesterId = const Value.absent(),
    this.confirmerId = const Value.absent(),
    this.walletId = const Value.absent(),
    this.amount = const Value.absent(),
    this.currency = const Value.absent(),
    this.method = const Value.absent(),
    this.status = const Value.absent(),
    this.evidenceUrl = const Value.absent(),
    this.confirmerNote = const Value.absent(),
    this.requestedAt = const Value.absent(),
    this.markedPaidAt = const Value.absent(),
    this.confirmedAt = const Value.absent(),
    this.cancelledAt = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  SettlementsCompanion.insert({
    required String id,
    required String businessId,
    required String requesterId,
    this.confirmerId = const Value.absent(),
    required String walletId,
    required int amount,
    required String currency,
    required String method,
    this.status = const Value.absent(),
    this.evidenceUrl = const Value.absent(),
    this.confirmerNote = const Value.absent(),
    this.requestedAt = const Value.absent(),
    this.markedPaidAt = const Value.absent(),
    this.confirmedAt = const Value.absent(),
    this.cancelledAt = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        businessId = Value(businessId),
        requesterId = Value(requesterId),
        walletId = Value(walletId),
        amount = Value(amount),
        currency = Value(currency),
        method = Value(method);
  static Insertable<Settlement> custom({
    Expression<String>? id,
    Expression<String>? businessId,
    Expression<String>? requesterId,
    Expression<String>? confirmerId,
    Expression<String>? walletId,
    Expression<int>? amount,
    Expression<String>? currency,
    Expression<String>? method,
    Expression<String>? status,
    Expression<String>? evidenceUrl,
    Expression<String>? confirmerNote,
    Expression<DateTime>? requestedAt,
    Expression<DateTime>? markedPaidAt,
    Expression<DateTime>? confirmedAt,
    Expression<DateTime>? cancelledAt,
    Expression<DateTime>? createdAt,
    Expression<DateTime>? updatedAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (businessId != null) 'business_id': businessId,
      if (requesterId != null) 'requester_id': requesterId,
      if (confirmerId != null) 'confirmer_id': confirmerId,
      if (walletId != null) 'wallet_id': walletId,
      if (amount != null) 'amount': amount,
      if (currency != null) 'currency': currency,
      if (method != null) 'method': method,
      if (status != null) 'status': status,
      if (evidenceUrl != null) 'evidence_url': evidenceUrl,
      if (confirmerNote != null) 'confirmer_note': confirmerNote,
      if (requestedAt != null) 'requested_at': requestedAt,
      if (markedPaidAt != null) 'marked_paid_at': markedPaidAt,
      if (confirmedAt != null) 'confirmed_at': confirmedAt,
      if (cancelledAt != null) 'cancelled_at': cancelledAt,
      if (createdAt != null) 'created_at': createdAt,
      if (updatedAt != null) 'updated_at': updatedAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  SettlementsCompanion copyWith(
      {Value<String>? id,
      Value<String>? businessId,
      Value<String>? requesterId,
      Value<String?>? confirmerId,
      Value<String>? walletId,
      Value<int>? amount,
      Value<String>? currency,
      Value<String>? method,
      Value<String>? status,
      Value<String?>? evidenceUrl,
      Value<String?>? confirmerNote,
      Value<DateTime>? requestedAt,
      Value<DateTime?>? markedPaidAt,
      Value<DateTime?>? confirmedAt,
      Value<DateTime?>? cancelledAt,
      Value<DateTime>? createdAt,
      Value<DateTime>? updatedAt,
      Value<int>? rowid}) {
    return SettlementsCompanion(
      id: id ?? this.id,
      businessId: businessId ?? this.businessId,
      requesterId: requesterId ?? this.requesterId,
      confirmerId: confirmerId ?? this.confirmerId,
      walletId: walletId ?? this.walletId,
      amount: amount ?? this.amount,
      currency: currency ?? this.currency,
      method: method ?? this.method,
      status: status ?? this.status,
      evidenceUrl: evidenceUrl ?? this.evidenceUrl,
      confirmerNote: confirmerNote ?? this.confirmerNote,
      requestedAt: requestedAt ?? this.requestedAt,
      markedPaidAt: markedPaidAt ?? this.markedPaidAt,
      confirmedAt: confirmedAt ?? this.confirmedAt,
      cancelledAt: cancelledAt ?? this.cancelledAt,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (businessId.present) {
      map['business_id'] = Variable<String>(businessId.value);
    }
    if (requesterId.present) {
      map['requester_id'] = Variable<String>(requesterId.value);
    }
    if (confirmerId.present) {
      map['confirmer_id'] = Variable<String>(confirmerId.value);
    }
    if (walletId.present) {
      map['wallet_id'] = Variable<String>(walletId.value);
    }
    if (amount.present) {
      map['amount'] = Variable<int>(amount.value);
    }
    if (currency.present) {
      map['currency'] = Variable<String>(currency.value);
    }
    if (method.present) {
      map['method'] = Variable<String>(method.value);
    }
    if (status.present) {
      map['status'] = Variable<String>(status.value);
    }
    if (evidenceUrl.present) {
      map['evidence_url'] = Variable<String>(evidenceUrl.value);
    }
    if (confirmerNote.present) {
      map['confirmer_note'] = Variable<String>(confirmerNote.value);
    }
    if (requestedAt.present) {
      map['requested_at'] = Variable<DateTime>(requestedAt.value);
    }
    if (markedPaidAt.present) {
      map['marked_paid_at'] = Variable<DateTime>(markedPaidAt.value);
    }
    if (confirmedAt.present) {
      map['confirmed_at'] = Variable<DateTime>(confirmedAt.value);
    }
    if (cancelledAt.present) {
      map['cancelled_at'] = Variable<DateTime>(cancelledAt.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (updatedAt.present) {
      map['updated_at'] = Variable<DateTime>(updatedAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('SettlementsCompanion(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('requesterId: $requesterId, ')
          ..write('confirmerId: $confirmerId, ')
          ..write('walletId: $walletId, ')
          ..write('amount: $amount, ')
          ..write('currency: $currency, ')
          ..write('method: $method, ')
          ..write('status: $status, ')
          ..write('evidenceUrl: $evidenceUrl, ')
          ..write('confirmerNote: $confirmerNote, ')
          ..write('requestedAt: $requestedAt, ')
          ..write('markedPaidAt: $markedPaidAt, ')
          ..write('confirmedAt: $confirmedAt, ')
          ..write('cancelledAt: $cancelledAt, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $ChatThreadsTable extends ChatThreads
    with TableInfo<$ChatThreadsTable, ChatThread> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $ChatThreadsTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _businessIdMeta =
      const VerificationMeta('businessId');
  @override
  late final GeneratedColumn<String> businessId = GeneratedColumn<String>(
      'business_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _orderIdMeta =
      const VerificationMeta('orderId');
  @override
  late final GeneratedColumn<String> orderId = GeneratedColumn<String>(
      'order_id', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _titleMeta = const VerificationMeta('title');
  @override
  late final GeneratedColumn<String> title = GeneratedColumn<String>(
      'title', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _updatedAtMeta =
      const VerificationMeta('updatedAt');
  @override
  late final GeneratedColumn<DateTime> updatedAt = GeneratedColumn<DateTime>(
      'updated_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns =>
      [id, businessId, orderId, title, createdAt, updatedAt];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'chat_threads';
  @override
  VerificationContext validateIntegrity(Insertable<ChatThread> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('business_id')) {
      context.handle(
          _businessIdMeta,
          businessId.isAcceptableOrUnknown(
              data['business_id']!, _businessIdMeta));
    } else if (isInserting) {
      context.missing(_businessIdMeta);
    }
    if (data.containsKey('order_id')) {
      context.handle(_orderIdMeta,
          orderId.isAcceptableOrUnknown(data['order_id']!, _orderIdMeta));
    }
    if (data.containsKey('title')) {
      context.handle(
          _titleMeta, title.isAcceptableOrUnknown(data['title']!, _titleMeta));
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    if (data.containsKey('updated_at')) {
      context.handle(_updatedAtMeta,
          updatedAt.isAcceptableOrUnknown(data['updated_at']!, _updatedAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  ChatThread map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return ChatThread(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      businessId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}business_id'])!,
      orderId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}order_id']),
      title: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}title']),
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
      updatedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}updated_at'])!,
    );
  }

  @override
  $ChatThreadsTable createAlias(String alias) {
    return $ChatThreadsTable(attachedDatabase, alias);
  }
}

class ChatThread extends DataClass implements Insertable<ChatThread> {
  final String id;
  final String businessId;
  final String? orderId;
  final String? title;
  final DateTime createdAt;
  final DateTime updatedAt;
  const ChatThread(
      {required this.id,
      required this.businessId,
      this.orderId,
      this.title,
      required this.createdAt,
      required this.updatedAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['business_id'] = Variable<String>(businessId);
    if (!nullToAbsent || orderId != null) {
      map['order_id'] = Variable<String>(orderId);
    }
    if (!nullToAbsent || title != null) {
      map['title'] = Variable<String>(title);
    }
    map['created_at'] = Variable<DateTime>(createdAt);
    map['updated_at'] = Variable<DateTime>(updatedAt);
    return map;
  }

  ChatThreadsCompanion toCompanion(bool nullToAbsent) {
    return ChatThreadsCompanion(
      id: Value(id),
      businessId: Value(businessId),
      orderId: orderId == null && nullToAbsent
          ? const Value.absent()
          : Value(orderId),
      title:
          title == null && nullToAbsent ? const Value.absent() : Value(title),
      createdAt: Value(createdAt),
      updatedAt: Value(updatedAt),
    );
  }

  factory ChatThread.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return ChatThread(
      id: serializer.fromJson<String>(json['id']),
      businessId: serializer.fromJson<String>(json['businessId']),
      orderId: serializer.fromJson<String?>(json['orderId']),
      title: serializer.fromJson<String?>(json['title']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
      updatedAt: serializer.fromJson<DateTime>(json['updatedAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'businessId': serializer.toJson<String>(businessId),
      'orderId': serializer.toJson<String?>(orderId),
      'title': serializer.toJson<String?>(title),
      'createdAt': serializer.toJson<DateTime>(createdAt),
      'updatedAt': serializer.toJson<DateTime>(updatedAt),
    };
  }

  ChatThread copyWith(
          {String? id,
          String? businessId,
          Value<String?> orderId = const Value.absent(),
          Value<String?> title = const Value.absent(),
          DateTime? createdAt,
          DateTime? updatedAt}) =>
      ChatThread(
        id: id ?? this.id,
        businessId: businessId ?? this.businessId,
        orderId: orderId.present ? orderId.value : this.orderId,
        title: title.present ? title.value : this.title,
        createdAt: createdAt ?? this.createdAt,
        updatedAt: updatedAt ?? this.updatedAt,
      );
  ChatThread copyWithCompanion(ChatThreadsCompanion data) {
    return ChatThread(
      id: data.id.present ? data.id.value : this.id,
      businessId:
          data.businessId.present ? data.businessId.value : this.businessId,
      orderId: data.orderId.present ? data.orderId.value : this.orderId,
      title: data.title.present ? data.title.value : this.title,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
      updatedAt: data.updatedAt.present ? data.updatedAt.value : this.updatedAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('ChatThread(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('orderId: $orderId, ')
          ..write('title: $title, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode =>
      Object.hash(id, businessId, orderId, title, createdAt, updatedAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is ChatThread &&
          other.id == this.id &&
          other.businessId == this.businessId &&
          other.orderId == this.orderId &&
          other.title == this.title &&
          other.createdAt == this.createdAt &&
          other.updatedAt == this.updatedAt);
}

class ChatThreadsCompanion extends UpdateCompanion<ChatThread> {
  final Value<String> id;
  final Value<String> businessId;
  final Value<String?> orderId;
  final Value<String?> title;
  final Value<DateTime> createdAt;
  final Value<DateTime> updatedAt;
  final Value<int> rowid;
  const ChatThreadsCompanion({
    this.id = const Value.absent(),
    this.businessId = const Value.absent(),
    this.orderId = const Value.absent(),
    this.title = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  ChatThreadsCompanion.insert({
    required String id,
    required String businessId,
    this.orderId = const Value.absent(),
    this.title = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        businessId = Value(businessId);
  static Insertable<ChatThread> custom({
    Expression<String>? id,
    Expression<String>? businessId,
    Expression<String>? orderId,
    Expression<String>? title,
    Expression<DateTime>? createdAt,
    Expression<DateTime>? updatedAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (businessId != null) 'business_id': businessId,
      if (orderId != null) 'order_id': orderId,
      if (title != null) 'title': title,
      if (createdAt != null) 'created_at': createdAt,
      if (updatedAt != null) 'updated_at': updatedAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  ChatThreadsCompanion copyWith(
      {Value<String>? id,
      Value<String>? businessId,
      Value<String?>? orderId,
      Value<String?>? title,
      Value<DateTime>? createdAt,
      Value<DateTime>? updatedAt,
      Value<int>? rowid}) {
    return ChatThreadsCompanion(
      id: id ?? this.id,
      businessId: businessId ?? this.businessId,
      orderId: orderId ?? this.orderId,
      title: title ?? this.title,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (businessId.present) {
      map['business_id'] = Variable<String>(businessId.value);
    }
    if (orderId.present) {
      map['order_id'] = Variable<String>(orderId.value);
    }
    if (title.present) {
      map['title'] = Variable<String>(title.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (updatedAt.present) {
      map['updated_at'] = Variable<DateTime>(updatedAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('ChatThreadsCompanion(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('orderId: $orderId, ')
          ..write('title: $title, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $ChatParticipantsTable extends ChatParticipants
    with TableInfo<$ChatParticipantsTable, ChatParticipant> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $ChatParticipantsTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _threadIdMeta =
      const VerificationMeta('threadId');
  @override
  late final GeneratedColumn<String> threadId = GeneratedColumn<String>(
      'thread_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _userIdMeta = const VerificationMeta('userId');
  @override
  late final GeneratedColumn<String> userId = GeneratedColumn<String>(
      'user_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _roleMeta = const VerificationMeta('role');
  @override
  late final GeneratedColumn<String> role = GeneratedColumn<String>(
      'role', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _joinedAtMeta =
      const VerificationMeta('joinedAt');
  @override
  late final GeneratedColumn<DateTime> joinedAt = GeneratedColumn<DateTime>(
      'joined_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _lastReadAtMeta =
      const VerificationMeta('lastReadAt');
  @override
  late final GeneratedColumn<DateTime> lastReadAt = GeneratedColumn<DateTime>(
      'last_read_at', aliasedName, true,
      type: DriftSqlType.dateTime, requiredDuringInsert: false);
  @override
  List<GeneratedColumn> get $columns =>
      [id, threadId, userId, role, joinedAt, lastReadAt];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'chat_participants';
  @override
  VerificationContext validateIntegrity(Insertable<ChatParticipant> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('thread_id')) {
      context.handle(_threadIdMeta,
          threadId.isAcceptableOrUnknown(data['thread_id']!, _threadIdMeta));
    } else if (isInserting) {
      context.missing(_threadIdMeta);
    }
    if (data.containsKey('user_id')) {
      context.handle(_userIdMeta,
          userId.isAcceptableOrUnknown(data['user_id']!, _userIdMeta));
    } else if (isInserting) {
      context.missing(_userIdMeta);
    }
    if (data.containsKey('role')) {
      context.handle(
          _roleMeta, role.isAcceptableOrUnknown(data['role']!, _roleMeta));
    } else if (isInserting) {
      context.missing(_roleMeta);
    }
    if (data.containsKey('joined_at')) {
      context.handle(_joinedAtMeta,
          joinedAt.isAcceptableOrUnknown(data['joined_at']!, _joinedAtMeta));
    }
    if (data.containsKey('last_read_at')) {
      context.handle(
          _lastReadAtMeta,
          lastReadAt.isAcceptableOrUnknown(
              data['last_read_at']!, _lastReadAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  ChatParticipant map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return ChatParticipant(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      threadId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}thread_id'])!,
      userId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}user_id'])!,
      role: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}role'])!,
      joinedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}joined_at'])!,
      lastReadAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}last_read_at']),
    );
  }

  @override
  $ChatParticipantsTable createAlias(String alias) {
    return $ChatParticipantsTable(attachedDatabase, alias);
  }
}

class ChatParticipant extends DataClass implements Insertable<ChatParticipant> {
  final String id;
  final String threadId;
  final String userId;
  final String role;
  final DateTime joinedAt;
  final DateTime? lastReadAt;
  const ChatParticipant(
      {required this.id,
      required this.threadId,
      required this.userId,
      required this.role,
      required this.joinedAt,
      this.lastReadAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['thread_id'] = Variable<String>(threadId);
    map['user_id'] = Variable<String>(userId);
    map['role'] = Variable<String>(role);
    map['joined_at'] = Variable<DateTime>(joinedAt);
    if (!nullToAbsent || lastReadAt != null) {
      map['last_read_at'] = Variable<DateTime>(lastReadAt);
    }
    return map;
  }

  ChatParticipantsCompanion toCompanion(bool nullToAbsent) {
    return ChatParticipantsCompanion(
      id: Value(id),
      threadId: Value(threadId),
      userId: Value(userId),
      role: Value(role),
      joinedAt: Value(joinedAt),
      lastReadAt: lastReadAt == null && nullToAbsent
          ? const Value.absent()
          : Value(lastReadAt),
    );
  }

  factory ChatParticipant.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return ChatParticipant(
      id: serializer.fromJson<String>(json['id']),
      threadId: serializer.fromJson<String>(json['threadId']),
      userId: serializer.fromJson<String>(json['userId']),
      role: serializer.fromJson<String>(json['role']),
      joinedAt: serializer.fromJson<DateTime>(json['joinedAt']),
      lastReadAt: serializer.fromJson<DateTime?>(json['lastReadAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'threadId': serializer.toJson<String>(threadId),
      'userId': serializer.toJson<String>(userId),
      'role': serializer.toJson<String>(role),
      'joinedAt': serializer.toJson<DateTime>(joinedAt),
      'lastReadAt': serializer.toJson<DateTime?>(lastReadAt),
    };
  }

  ChatParticipant copyWith(
          {String? id,
          String? threadId,
          String? userId,
          String? role,
          DateTime? joinedAt,
          Value<DateTime?> lastReadAt = const Value.absent()}) =>
      ChatParticipant(
        id: id ?? this.id,
        threadId: threadId ?? this.threadId,
        userId: userId ?? this.userId,
        role: role ?? this.role,
        joinedAt: joinedAt ?? this.joinedAt,
        lastReadAt: lastReadAt.present ? lastReadAt.value : this.lastReadAt,
      );
  ChatParticipant copyWithCompanion(ChatParticipantsCompanion data) {
    return ChatParticipant(
      id: data.id.present ? data.id.value : this.id,
      threadId: data.threadId.present ? data.threadId.value : this.threadId,
      userId: data.userId.present ? data.userId.value : this.userId,
      role: data.role.present ? data.role.value : this.role,
      joinedAt: data.joinedAt.present ? data.joinedAt.value : this.joinedAt,
      lastReadAt:
          data.lastReadAt.present ? data.lastReadAt.value : this.lastReadAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('ChatParticipant(')
          ..write('id: $id, ')
          ..write('threadId: $threadId, ')
          ..write('userId: $userId, ')
          ..write('role: $role, ')
          ..write('joinedAt: $joinedAt, ')
          ..write('lastReadAt: $lastReadAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode =>
      Object.hash(id, threadId, userId, role, joinedAt, lastReadAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is ChatParticipant &&
          other.id == this.id &&
          other.threadId == this.threadId &&
          other.userId == this.userId &&
          other.role == this.role &&
          other.joinedAt == this.joinedAt &&
          other.lastReadAt == this.lastReadAt);
}

class ChatParticipantsCompanion extends UpdateCompanion<ChatParticipant> {
  final Value<String> id;
  final Value<String> threadId;
  final Value<String> userId;
  final Value<String> role;
  final Value<DateTime> joinedAt;
  final Value<DateTime?> lastReadAt;
  final Value<int> rowid;
  const ChatParticipantsCompanion({
    this.id = const Value.absent(),
    this.threadId = const Value.absent(),
    this.userId = const Value.absent(),
    this.role = const Value.absent(),
    this.joinedAt = const Value.absent(),
    this.lastReadAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  ChatParticipantsCompanion.insert({
    required String id,
    required String threadId,
    required String userId,
    required String role,
    this.joinedAt = const Value.absent(),
    this.lastReadAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        threadId = Value(threadId),
        userId = Value(userId),
        role = Value(role);
  static Insertable<ChatParticipant> custom({
    Expression<String>? id,
    Expression<String>? threadId,
    Expression<String>? userId,
    Expression<String>? role,
    Expression<DateTime>? joinedAt,
    Expression<DateTime>? lastReadAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (threadId != null) 'thread_id': threadId,
      if (userId != null) 'user_id': userId,
      if (role != null) 'role': role,
      if (joinedAt != null) 'joined_at': joinedAt,
      if (lastReadAt != null) 'last_read_at': lastReadAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  ChatParticipantsCompanion copyWith(
      {Value<String>? id,
      Value<String>? threadId,
      Value<String>? userId,
      Value<String>? role,
      Value<DateTime>? joinedAt,
      Value<DateTime?>? lastReadAt,
      Value<int>? rowid}) {
    return ChatParticipantsCompanion(
      id: id ?? this.id,
      threadId: threadId ?? this.threadId,
      userId: userId ?? this.userId,
      role: role ?? this.role,
      joinedAt: joinedAt ?? this.joinedAt,
      lastReadAt: lastReadAt ?? this.lastReadAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (threadId.present) {
      map['thread_id'] = Variable<String>(threadId.value);
    }
    if (userId.present) {
      map['user_id'] = Variable<String>(userId.value);
    }
    if (role.present) {
      map['role'] = Variable<String>(role.value);
    }
    if (joinedAt.present) {
      map['joined_at'] = Variable<DateTime>(joinedAt.value);
    }
    if (lastReadAt.present) {
      map['last_read_at'] = Variable<DateTime>(lastReadAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('ChatParticipantsCompanion(')
          ..write('id: $id, ')
          ..write('threadId: $threadId, ')
          ..write('userId: $userId, ')
          ..write('role: $role, ')
          ..write('joinedAt: $joinedAt, ')
          ..write('lastReadAt: $lastReadAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $ChatMessagesTable extends ChatMessages
    with TableInfo<$ChatMessagesTable, ChatMessage> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $ChatMessagesTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _threadIdMeta =
      const VerificationMeta('threadId');
  @override
  late final GeneratedColumn<String> threadId = GeneratedColumn<String>(
      'thread_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _senderIdMeta =
      const VerificationMeta('senderId');
  @override
  late final GeneratedColumn<String> senderId = GeneratedColumn<String>(
      'sender_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _contentMeta =
      const VerificationMeta('content');
  @override
  late final GeneratedColumn<String> content = GeneratedColumn<String>(
      'content', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _mediaUrlMeta =
      const VerificationMeta('mediaUrl');
  @override
  late final GeneratedColumn<String> mediaUrl = GeneratedColumn<String>(
      'media_url', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _mediaTypeMeta =
      const VerificationMeta('mediaType');
  @override
  late final GeneratedColumn<String> mediaType = GeneratedColumn<String>(
      'media_type', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns =>
      [id, threadId, senderId, content, mediaUrl, mediaType, createdAt];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'chat_messages';
  @override
  VerificationContext validateIntegrity(Insertable<ChatMessage> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('thread_id')) {
      context.handle(_threadIdMeta,
          threadId.isAcceptableOrUnknown(data['thread_id']!, _threadIdMeta));
    } else if (isInserting) {
      context.missing(_threadIdMeta);
    }
    if (data.containsKey('sender_id')) {
      context.handle(_senderIdMeta,
          senderId.isAcceptableOrUnknown(data['sender_id']!, _senderIdMeta));
    } else if (isInserting) {
      context.missing(_senderIdMeta);
    }
    if (data.containsKey('content')) {
      context.handle(_contentMeta,
          content.isAcceptableOrUnknown(data['content']!, _contentMeta));
    } else if (isInserting) {
      context.missing(_contentMeta);
    }
    if (data.containsKey('media_url')) {
      context.handle(_mediaUrlMeta,
          mediaUrl.isAcceptableOrUnknown(data['media_url']!, _mediaUrlMeta));
    }
    if (data.containsKey('media_type')) {
      context.handle(_mediaTypeMeta,
          mediaType.isAcceptableOrUnknown(data['media_type']!, _mediaTypeMeta));
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  ChatMessage map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return ChatMessage(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      threadId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}thread_id'])!,
      senderId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}sender_id'])!,
      content: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}content'])!,
      mediaUrl: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}media_url']),
      mediaType: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}media_type']),
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
    );
  }

  @override
  $ChatMessagesTable createAlias(String alias) {
    return $ChatMessagesTable(attachedDatabase, alias);
  }
}

class ChatMessage extends DataClass implements Insertable<ChatMessage> {
  final String id;
  final String threadId;
  final String senderId;
  final String content;
  final String? mediaUrl;
  final String? mediaType;
  final DateTime createdAt;
  const ChatMessage(
      {required this.id,
      required this.threadId,
      required this.senderId,
      required this.content,
      this.mediaUrl,
      this.mediaType,
      required this.createdAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['thread_id'] = Variable<String>(threadId);
    map['sender_id'] = Variable<String>(senderId);
    map['content'] = Variable<String>(content);
    if (!nullToAbsent || mediaUrl != null) {
      map['media_url'] = Variable<String>(mediaUrl);
    }
    if (!nullToAbsent || mediaType != null) {
      map['media_type'] = Variable<String>(mediaType);
    }
    map['created_at'] = Variable<DateTime>(createdAt);
    return map;
  }

  ChatMessagesCompanion toCompanion(bool nullToAbsent) {
    return ChatMessagesCompanion(
      id: Value(id),
      threadId: Value(threadId),
      senderId: Value(senderId),
      content: Value(content),
      mediaUrl: mediaUrl == null && nullToAbsent
          ? const Value.absent()
          : Value(mediaUrl),
      mediaType: mediaType == null && nullToAbsent
          ? const Value.absent()
          : Value(mediaType),
      createdAt: Value(createdAt),
    );
  }

  factory ChatMessage.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return ChatMessage(
      id: serializer.fromJson<String>(json['id']),
      threadId: serializer.fromJson<String>(json['threadId']),
      senderId: serializer.fromJson<String>(json['senderId']),
      content: serializer.fromJson<String>(json['content']),
      mediaUrl: serializer.fromJson<String?>(json['mediaUrl']),
      mediaType: serializer.fromJson<String?>(json['mediaType']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'threadId': serializer.toJson<String>(threadId),
      'senderId': serializer.toJson<String>(senderId),
      'content': serializer.toJson<String>(content),
      'mediaUrl': serializer.toJson<String?>(mediaUrl),
      'mediaType': serializer.toJson<String?>(mediaType),
      'createdAt': serializer.toJson<DateTime>(createdAt),
    };
  }

  ChatMessage copyWith(
          {String? id,
          String? threadId,
          String? senderId,
          String? content,
          Value<String?> mediaUrl = const Value.absent(),
          Value<String?> mediaType = const Value.absent(),
          DateTime? createdAt}) =>
      ChatMessage(
        id: id ?? this.id,
        threadId: threadId ?? this.threadId,
        senderId: senderId ?? this.senderId,
        content: content ?? this.content,
        mediaUrl: mediaUrl.present ? mediaUrl.value : this.mediaUrl,
        mediaType: mediaType.present ? mediaType.value : this.mediaType,
        createdAt: createdAt ?? this.createdAt,
      );
  ChatMessage copyWithCompanion(ChatMessagesCompanion data) {
    return ChatMessage(
      id: data.id.present ? data.id.value : this.id,
      threadId: data.threadId.present ? data.threadId.value : this.threadId,
      senderId: data.senderId.present ? data.senderId.value : this.senderId,
      content: data.content.present ? data.content.value : this.content,
      mediaUrl: data.mediaUrl.present ? data.mediaUrl.value : this.mediaUrl,
      mediaType: data.mediaType.present ? data.mediaType.value : this.mediaType,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('ChatMessage(')
          ..write('id: $id, ')
          ..write('threadId: $threadId, ')
          ..write('senderId: $senderId, ')
          ..write('content: $content, ')
          ..write('mediaUrl: $mediaUrl, ')
          ..write('mediaType: $mediaType, ')
          ..write('createdAt: $createdAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(
      id, threadId, senderId, content, mediaUrl, mediaType, createdAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is ChatMessage &&
          other.id == this.id &&
          other.threadId == this.threadId &&
          other.senderId == this.senderId &&
          other.content == this.content &&
          other.mediaUrl == this.mediaUrl &&
          other.mediaType == this.mediaType &&
          other.createdAt == this.createdAt);
}

class ChatMessagesCompanion extends UpdateCompanion<ChatMessage> {
  final Value<String> id;
  final Value<String> threadId;
  final Value<String> senderId;
  final Value<String> content;
  final Value<String?> mediaUrl;
  final Value<String?> mediaType;
  final Value<DateTime> createdAt;
  final Value<int> rowid;
  const ChatMessagesCompanion({
    this.id = const Value.absent(),
    this.threadId = const Value.absent(),
    this.senderId = const Value.absent(),
    this.content = const Value.absent(),
    this.mediaUrl = const Value.absent(),
    this.mediaType = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  ChatMessagesCompanion.insert({
    required String id,
    required String threadId,
    required String senderId,
    required String content,
    this.mediaUrl = const Value.absent(),
    this.mediaType = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        threadId = Value(threadId),
        senderId = Value(senderId),
        content = Value(content);
  static Insertable<ChatMessage> custom({
    Expression<String>? id,
    Expression<String>? threadId,
    Expression<String>? senderId,
    Expression<String>? content,
    Expression<String>? mediaUrl,
    Expression<String>? mediaType,
    Expression<DateTime>? createdAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (threadId != null) 'thread_id': threadId,
      if (senderId != null) 'sender_id': senderId,
      if (content != null) 'content': content,
      if (mediaUrl != null) 'media_url': mediaUrl,
      if (mediaType != null) 'media_type': mediaType,
      if (createdAt != null) 'created_at': createdAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  ChatMessagesCompanion copyWith(
      {Value<String>? id,
      Value<String>? threadId,
      Value<String>? senderId,
      Value<String>? content,
      Value<String?>? mediaUrl,
      Value<String?>? mediaType,
      Value<DateTime>? createdAt,
      Value<int>? rowid}) {
    return ChatMessagesCompanion(
      id: id ?? this.id,
      threadId: threadId ?? this.threadId,
      senderId: senderId ?? this.senderId,
      content: content ?? this.content,
      mediaUrl: mediaUrl ?? this.mediaUrl,
      mediaType: mediaType ?? this.mediaType,
      createdAt: createdAt ?? this.createdAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (threadId.present) {
      map['thread_id'] = Variable<String>(threadId.value);
    }
    if (senderId.present) {
      map['sender_id'] = Variable<String>(senderId.value);
    }
    if (content.present) {
      map['content'] = Variable<String>(content.value);
    }
    if (mediaUrl.present) {
      map['media_url'] = Variable<String>(mediaUrl.value);
    }
    if (mediaType.present) {
      map['media_type'] = Variable<String>(mediaType.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('ChatMessagesCompanion(')
          ..write('id: $id, ')
          ..write('threadId: $threadId, ')
          ..write('senderId: $senderId, ')
          ..write('content: $content, ')
          ..write('mediaUrl: $mediaUrl, ')
          ..write('mediaType: $mediaType, ')
          ..write('createdAt: $createdAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $BroadcastMessagesTable extends BroadcastMessages
    with TableInfo<$BroadcastMessagesTable, BroadcastMessage> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $BroadcastMessagesTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _businessIdMeta =
      const VerificationMeta('businessId');
  @override
  late final GeneratedColumn<String> businessId = GeneratedColumn<String>(
      'business_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _senderIdMeta =
      const VerificationMeta('senderId');
  @override
  late final GeneratedColumn<String> senderId = GeneratedColumn<String>(
      'sender_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _titleMeta = const VerificationMeta('title');
  @override
  late final GeneratedColumn<String> title = GeneratedColumn<String>(
      'title', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _contentMeta =
      const VerificationMeta('content');
  @override
  late final GeneratedColumn<String> content = GeneratedColumn<String>(
      'content', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _mediaUrlMeta =
      const VerificationMeta('mediaUrl');
  @override
  late final GeneratedColumn<String> mediaUrl = GeneratedColumn<String>(
      'media_url', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _sentAtMeta = const VerificationMeta('sentAt');
  @override
  late final GeneratedColumn<DateTime> sentAt = GeneratedColumn<DateTime>(
      'sent_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns =>
      [id, businessId, senderId, title, content, mediaUrl, sentAt];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'broadcast_messages';
  @override
  VerificationContext validateIntegrity(Insertable<BroadcastMessage> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('business_id')) {
      context.handle(
          _businessIdMeta,
          businessId.isAcceptableOrUnknown(
              data['business_id']!, _businessIdMeta));
    } else if (isInserting) {
      context.missing(_businessIdMeta);
    }
    if (data.containsKey('sender_id')) {
      context.handle(_senderIdMeta,
          senderId.isAcceptableOrUnknown(data['sender_id']!, _senderIdMeta));
    } else if (isInserting) {
      context.missing(_senderIdMeta);
    }
    if (data.containsKey('title')) {
      context.handle(
          _titleMeta, title.isAcceptableOrUnknown(data['title']!, _titleMeta));
    } else if (isInserting) {
      context.missing(_titleMeta);
    }
    if (data.containsKey('content')) {
      context.handle(_contentMeta,
          content.isAcceptableOrUnknown(data['content']!, _contentMeta));
    } else if (isInserting) {
      context.missing(_contentMeta);
    }
    if (data.containsKey('media_url')) {
      context.handle(_mediaUrlMeta,
          mediaUrl.isAcceptableOrUnknown(data['media_url']!, _mediaUrlMeta));
    }
    if (data.containsKey('sent_at')) {
      context.handle(_sentAtMeta,
          sentAt.isAcceptableOrUnknown(data['sent_at']!, _sentAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  BroadcastMessage map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return BroadcastMessage(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      businessId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}business_id'])!,
      senderId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}sender_id'])!,
      title: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}title'])!,
      content: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}content'])!,
      mediaUrl: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}media_url']),
      sentAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}sent_at'])!,
    );
  }

  @override
  $BroadcastMessagesTable createAlias(String alias) {
    return $BroadcastMessagesTable(attachedDatabase, alias);
  }
}

class BroadcastMessage extends DataClass
    implements Insertable<BroadcastMessage> {
  final String id;
  final String businessId;
  final String senderId;
  final String title;
  final String content;
  final String? mediaUrl;
  final DateTime sentAt;
  const BroadcastMessage(
      {required this.id,
      required this.businessId,
      required this.senderId,
      required this.title,
      required this.content,
      this.mediaUrl,
      required this.sentAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['business_id'] = Variable<String>(businessId);
    map['sender_id'] = Variable<String>(senderId);
    map['title'] = Variable<String>(title);
    map['content'] = Variable<String>(content);
    if (!nullToAbsent || mediaUrl != null) {
      map['media_url'] = Variable<String>(mediaUrl);
    }
    map['sent_at'] = Variable<DateTime>(sentAt);
    return map;
  }

  BroadcastMessagesCompanion toCompanion(bool nullToAbsent) {
    return BroadcastMessagesCompanion(
      id: Value(id),
      businessId: Value(businessId),
      senderId: Value(senderId),
      title: Value(title),
      content: Value(content),
      mediaUrl: mediaUrl == null && nullToAbsent
          ? const Value.absent()
          : Value(mediaUrl),
      sentAt: Value(sentAt),
    );
  }

  factory BroadcastMessage.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return BroadcastMessage(
      id: serializer.fromJson<String>(json['id']),
      businessId: serializer.fromJson<String>(json['businessId']),
      senderId: serializer.fromJson<String>(json['senderId']),
      title: serializer.fromJson<String>(json['title']),
      content: serializer.fromJson<String>(json['content']),
      mediaUrl: serializer.fromJson<String?>(json['mediaUrl']),
      sentAt: serializer.fromJson<DateTime>(json['sentAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'businessId': serializer.toJson<String>(businessId),
      'senderId': serializer.toJson<String>(senderId),
      'title': serializer.toJson<String>(title),
      'content': serializer.toJson<String>(content),
      'mediaUrl': serializer.toJson<String?>(mediaUrl),
      'sentAt': serializer.toJson<DateTime>(sentAt),
    };
  }

  BroadcastMessage copyWith(
          {String? id,
          String? businessId,
          String? senderId,
          String? title,
          String? content,
          Value<String?> mediaUrl = const Value.absent(),
          DateTime? sentAt}) =>
      BroadcastMessage(
        id: id ?? this.id,
        businessId: businessId ?? this.businessId,
        senderId: senderId ?? this.senderId,
        title: title ?? this.title,
        content: content ?? this.content,
        mediaUrl: mediaUrl.present ? mediaUrl.value : this.mediaUrl,
        sentAt: sentAt ?? this.sentAt,
      );
  BroadcastMessage copyWithCompanion(BroadcastMessagesCompanion data) {
    return BroadcastMessage(
      id: data.id.present ? data.id.value : this.id,
      businessId:
          data.businessId.present ? data.businessId.value : this.businessId,
      senderId: data.senderId.present ? data.senderId.value : this.senderId,
      title: data.title.present ? data.title.value : this.title,
      content: data.content.present ? data.content.value : this.content,
      mediaUrl: data.mediaUrl.present ? data.mediaUrl.value : this.mediaUrl,
      sentAt: data.sentAt.present ? data.sentAt.value : this.sentAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('BroadcastMessage(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('senderId: $senderId, ')
          ..write('title: $title, ')
          ..write('content: $content, ')
          ..write('mediaUrl: $mediaUrl, ')
          ..write('sentAt: $sentAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode =>
      Object.hash(id, businessId, senderId, title, content, mediaUrl, sentAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is BroadcastMessage &&
          other.id == this.id &&
          other.businessId == this.businessId &&
          other.senderId == this.senderId &&
          other.title == this.title &&
          other.content == this.content &&
          other.mediaUrl == this.mediaUrl &&
          other.sentAt == this.sentAt);
}

class BroadcastMessagesCompanion extends UpdateCompanion<BroadcastMessage> {
  final Value<String> id;
  final Value<String> businessId;
  final Value<String> senderId;
  final Value<String> title;
  final Value<String> content;
  final Value<String?> mediaUrl;
  final Value<DateTime> sentAt;
  final Value<int> rowid;
  const BroadcastMessagesCompanion({
    this.id = const Value.absent(),
    this.businessId = const Value.absent(),
    this.senderId = const Value.absent(),
    this.title = const Value.absent(),
    this.content = const Value.absent(),
    this.mediaUrl = const Value.absent(),
    this.sentAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  BroadcastMessagesCompanion.insert({
    required String id,
    required String businessId,
    required String senderId,
    required String title,
    required String content,
    this.mediaUrl = const Value.absent(),
    this.sentAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        businessId = Value(businessId),
        senderId = Value(senderId),
        title = Value(title),
        content = Value(content);
  static Insertable<BroadcastMessage> custom({
    Expression<String>? id,
    Expression<String>? businessId,
    Expression<String>? senderId,
    Expression<String>? title,
    Expression<String>? content,
    Expression<String>? mediaUrl,
    Expression<DateTime>? sentAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (businessId != null) 'business_id': businessId,
      if (senderId != null) 'sender_id': senderId,
      if (title != null) 'title': title,
      if (content != null) 'content': content,
      if (mediaUrl != null) 'media_url': mediaUrl,
      if (sentAt != null) 'sent_at': sentAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  BroadcastMessagesCompanion copyWith(
      {Value<String>? id,
      Value<String>? businessId,
      Value<String>? senderId,
      Value<String>? title,
      Value<String>? content,
      Value<String?>? mediaUrl,
      Value<DateTime>? sentAt,
      Value<int>? rowid}) {
    return BroadcastMessagesCompanion(
      id: id ?? this.id,
      businessId: businessId ?? this.businessId,
      senderId: senderId ?? this.senderId,
      title: title ?? this.title,
      content: content ?? this.content,
      mediaUrl: mediaUrl ?? this.mediaUrl,
      sentAt: sentAt ?? this.sentAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (businessId.present) {
      map['business_id'] = Variable<String>(businessId.value);
    }
    if (senderId.present) {
      map['sender_id'] = Variable<String>(senderId.value);
    }
    if (title.present) {
      map['title'] = Variable<String>(title.value);
    }
    if (content.present) {
      map['content'] = Variable<String>(content.value);
    }
    if (mediaUrl.present) {
      map['media_url'] = Variable<String>(mediaUrl.value);
    }
    if (sentAt.present) {
      map['sent_at'] = Variable<DateTime>(sentAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('BroadcastMessagesCompanion(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('senderId: $senderId, ')
          ..write('title: $title, ')
          ..write('content: $content, ')
          ..write('mediaUrl: $mediaUrl, ')
          ..write('sentAt: $sentAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $SyncQueueTable extends SyncQueue
    with TableInfo<$SyncQueueTable, SyncQueueData> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $SyncQueueTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<int> id = GeneratedColumn<int>(
      'id', aliasedName, false,
      hasAutoIncrement: true,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultConstraints:
          GeneratedColumn.constraintIsAlways('PRIMARY KEY AUTOINCREMENT'));
  static const VerificationMeta _entityTypeMeta =
      const VerificationMeta('entityType');
  @override
  late final GeneratedColumn<String> entityType = GeneratedColumn<String>(
      'entity_type', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _entityIdMeta =
      const VerificationMeta('entityId');
  @override
  late final GeneratedColumn<String> entityId = GeneratedColumn<String>(
      'entity_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _operationMeta =
      const VerificationMeta('operation');
  @override
  late final GeneratedColumn<String> operation = GeneratedColumn<String>(
      'operation', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _payloadJsonMeta =
      const VerificationMeta('payloadJson');
  @override
  late final GeneratedColumn<String> payloadJson = GeneratedColumn<String>(
      'payload_json', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _idempotencyKeyMeta =
      const VerificationMeta('idempotencyKey');
  @override
  late final GeneratedColumn<String> idempotencyKey = GeneratedColumn<String>(
      'idempotency_key', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _statusMeta = const VerificationMeta('status');
  @override
  late final GeneratedColumn<String> status = GeneratedColumn<String>(
      'status', aliasedName, false,
      type: DriftSqlType.string,
      requiredDuringInsert: false,
      defaultValue: const Constant('pending'));
  static const VerificationMeta _retryCountMeta =
      const VerificationMeta('retryCount');
  @override
  late final GeneratedColumn<int> retryCount = GeneratedColumn<int>(
      'retry_count', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _syncedAtMeta =
      const VerificationMeta('syncedAt');
  @override
  late final GeneratedColumn<DateTime> syncedAt = GeneratedColumn<DateTime>(
      'synced_at', aliasedName, true,
      type: DriftSqlType.dateTime, requiredDuringInsert: false);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        entityType,
        entityId,
        operation,
        payloadJson,
        idempotencyKey,
        status,
        retryCount,
        createdAt,
        syncedAt
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'sync_queue';
  @override
  VerificationContext validateIntegrity(Insertable<SyncQueueData> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    }
    if (data.containsKey('entity_type')) {
      context.handle(
          _entityTypeMeta,
          entityType.isAcceptableOrUnknown(
              data['entity_type']!, _entityTypeMeta));
    } else if (isInserting) {
      context.missing(_entityTypeMeta);
    }
    if (data.containsKey('entity_id')) {
      context.handle(_entityIdMeta,
          entityId.isAcceptableOrUnknown(data['entity_id']!, _entityIdMeta));
    } else if (isInserting) {
      context.missing(_entityIdMeta);
    }
    if (data.containsKey('operation')) {
      context.handle(_operationMeta,
          operation.isAcceptableOrUnknown(data['operation']!, _operationMeta));
    } else if (isInserting) {
      context.missing(_operationMeta);
    }
    if (data.containsKey('payload_json')) {
      context.handle(
          _payloadJsonMeta,
          payloadJson.isAcceptableOrUnknown(
              data['payload_json']!, _payloadJsonMeta));
    } else if (isInserting) {
      context.missing(_payloadJsonMeta);
    }
    if (data.containsKey('idempotency_key')) {
      context.handle(
          _idempotencyKeyMeta,
          idempotencyKey.isAcceptableOrUnknown(
              data['idempotency_key']!, _idempotencyKeyMeta));
    } else if (isInserting) {
      context.missing(_idempotencyKeyMeta);
    }
    if (data.containsKey('status')) {
      context.handle(_statusMeta,
          status.isAcceptableOrUnknown(data['status']!, _statusMeta));
    }
    if (data.containsKey('retry_count')) {
      context.handle(
          _retryCountMeta,
          retryCount.isAcceptableOrUnknown(
              data['retry_count']!, _retryCountMeta));
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    if (data.containsKey('synced_at')) {
      context.handle(_syncedAtMeta,
          syncedAt.isAcceptableOrUnknown(data['synced_at']!, _syncedAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  SyncQueueData map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return SyncQueueData(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}id'])!,
      entityType: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}entity_type'])!,
      entityId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}entity_id'])!,
      operation: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}operation'])!,
      payloadJson: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}payload_json'])!,
      idempotencyKey: attachedDatabase.typeMapping.read(
          DriftSqlType.string, data['${effectivePrefix}idempotency_key'])!,
      status: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}status'])!,
      retryCount: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}retry_count'])!,
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
      syncedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}synced_at']),
    );
  }

  @override
  $SyncQueueTable createAlias(String alias) {
    return $SyncQueueTable(attachedDatabase, alias);
  }
}

class SyncQueueData extends DataClass implements Insertable<SyncQueueData> {
  final int id;
  final String entityType;
  final String entityId;
  final String operation;
  final String payloadJson;
  final String idempotencyKey;
  final String status;
  final int retryCount;
  final DateTime createdAt;
  final DateTime? syncedAt;
  const SyncQueueData(
      {required this.id,
      required this.entityType,
      required this.entityId,
      required this.operation,
      required this.payloadJson,
      required this.idempotencyKey,
      required this.status,
      required this.retryCount,
      required this.createdAt,
      this.syncedAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<int>(id);
    map['entity_type'] = Variable<String>(entityType);
    map['entity_id'] = Variable<String>(entityId);
    map['operation'] = Variable<String>(operation);
    map['payload_json'] = Variable<String>(payloadJson);
    map['idempotency_key'] = Variable<String>(idempotencyKey);
    map['status'] = Variable<String>(status);
    map['retry_count'] = Variable<int>(retryCount);
    map['created_at'] = Variable<DateTime>(createdAt);
    if (!nullToAbsent || syncedAt != null) {
      map['synced_at'] = Variable<DateTime>(syncedAt);
    }
    return map;
  }

  SyncQueueCompanion toCompanion(bool nullToAbsent) {
    return SyncQueueCompanion(
      id: Value(id),
      entityType: Value(entityType),
      entityId: Value(entityId),
      operation: Value(operation),
      payloadJson: Value(payloadJson),
      idempotencyKey: Value(idempotencyKey),
      status: Value(status),
      retryCount: Value(retryCount),
      createdAt: Value(createdAt),
      syncedAt: syncedAt == null && nullToAbsent
          ? const Value.absent()
          : Value(syncedAt),
    );
  }

  factory SyncQueueData.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return SyncQueueData(
      id: serializer.fromJson<int>(json['id']),
      entityType: serializer.fromJson<String>(json['entityType']),
      entityId: serializer.fromJson<String>(json['entityId']),
      operation: serializer.fromJson<String>(json['operation']),
      payloadJson: serializer.fromJson<String>(json['payloadJson']),
      idempotencyKey: serializer.fromJson<String>(json['idempotencyKey']),
      status: serializer.fromJson<String>(json['status']),
      retryCount: serializer.fromJson<int>(json['retryCount']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
      syncedAt: serializer.fromJson<DateTime?>(json['syncedAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<int>(id),
      'entityType': serializer.toJson<String>(entityType),
      'entityId': serializer.toJson<String>(entityId),
      'operation': serializer.toJson<String>(operation),
      'payloadJson': serializer.toJson<String>(payloadJson),
      'idempotencyKey': serializer.toJson<String>(idempotencyKey),
      'status': serializer.toJson<String>(status),
      'retryCount': serializer.toJson<int>(retryCount),
      'createdAt': serializer.toJson<DateTime>(createdAt),
      'syncedAt': serializer.toJson<DateTime?>(syncedAt),
    };
  }

  SyncQueueData copyWith(
          {int? id,
          String? entityType,
          String? entityId,
          String? operation,
          String? payloadJson,
          String? idempotencyKey,
          String? status,
          int? retryCount,
          DateTime? createdAt,
          Value<DateTime?> syncedAt = const Value.absent()}) =>
      SyncQueueData(
        id: id ?? this.id,
        entityType: entityType ?? this.entityType,
        entityId: entityId ?? this.entityId,
        operation: operation ?? this.operation,
        payloadJson: payloadJson ?? this.payloadJson,
        idempotencyKey: idempotencyKey ?? this.idempotencyKey,
        status: status ?? this.status,
        retryCount: retryCount ?? this.retryCount,
        createdAt: createdAt ?? this.createdAt,
        syncedAt: syncedAt.present ? syncedAt.value : this.syncedAt,
      );
  SyncQueueData copyWithCompanion(SyncQueueCompanion data) {
    return SyncQueueData(
      id: data.id.present ? data.id.value : this.id,
      entityType:
          data.entityType.present ? data.entityType.value : this.entityType,
      entityId: data.entityId.present ? data.entityId.value : this.entityId,
      operation: data.operation.present ? data.operation.value : this.operation,
      payloadJson:
          data.payloadJson.present ? data.payloadJson.value : this.payloadJson,
      idempotencyKey: data.idempotencyKey.present
          ? data.idempotencyKey.value
          : this.idempotencyKey,
      status: data.status.present ? data.status.value : this.status,
      retryCount:
          data.retryCount.present ? data.retryCount.value : this.retryCount,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
      syncedAt: data.syncedAt.present ? data.syncedAt.value : this.syncedAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('SyncQueueData(')
          ..write('id: $id, ')
          ..write('entityType: $entityType, ')
          ..write('entityId: $entityId, ')
          ..write('operation: $operation, ')
          ..write('payloadJson: $payloadJson, ')
          ..write('idempotencyKey: $idempotencyKey, ')
          ..write('status: $status, ')
          ..write('retryCount: $retryCount, ')
          ..write('createdAt: $createdAt, ')
          ..write('syncedAt: $syncedAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(id, entityType, entityId, operation,
      payloadJson, idempotencyKey, status, retryCount, createdAt, syncedAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is SyncQueueData &&
          other.id == this.id &&
          other.entityType == this.entityType &&
          other.entityId == this.entityId &&
          other.operation == this.operation &&
          other.payloadJson == this.payloadJson &&
          other.idempotencyKey == this.idempotencyKey &&
          other.status == this.status &&
          other.retryCount == this.retryCount &&
          other.createdAt == this.createdAt &&
          other.syncedAt == this.syncedAt);
}

class SyncQueueCompanion extends UpdateCompanion<SyncQueueData> {
  final Value<int> id;
  final Value<String> entityType;
  final Value<String> entityId;
  final Value<String> operation;
  final Value<String> payloadJson;
  final Value<String> idempotencyKey;
  final Value<String> status;
  final Value<int> retryCount;
  final Value<DateTime> createdAt;
  final Value<DateTime?> syncedAt;
  const SyncQueueCompanion({
    this.id = const Value.absent(),
    this.entityType = const Value.absent(),
    this.entityId = const Value.absent(),
    this.operation = const Value.absent(),
    this.payloadJson = const Value.absent(),
    this.idempotencyKey = const Value.absent(),
    this.status = const Value.absent(),
    this.retryCount = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.syncedAt = const Value.absent(),
  });
  SyncQueueCompanion.insert({
    this.id = const Value.absent(),
    required String entityType,
    required String entityId,
    required String operation,
    required String payloadJson,
    required String idempotencyKey,
    this.status = const Value.absent(),
    this.retryCount = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.syncedAt = const Value.absent(),
  })  : entityType = Value(entityType),
        entityId = Value(entityId),
        operation = Value(operation),
        payloadJson = Value(payloadJson),
        idempotencyKey = Value(idempotencyKey);
  static Insertable<SyncQueueData> custom({
    Expression<int>? id,
    Expression<String>? entityType,
    Expression<String>? entityId,
    Expression<String>? operation,
    Expression<String>? payloadJson,
    Expression<String>? idempotencyKey,
    Expression<String>? status,
    Expression<int>? retryCount,
    Expression<DateTime>? createdAt,
    Expression<DateTime>? syncedAt,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (entityType != null) 'entity_type': entityType,
      if (entityId != null) 'entity_id': entityId,
      if (operation != null) 'operation': operation,
      if (payloadJson != null) 'payload_json': payloadJson,
      if (idempotencyKey != null) 'idempotency_key': idempotencyKey,
      if (status != null) 'status': status,
      if (retryCount != null) 'retry_count': retryCount,
      if (createdAt != null) 'created_at': createdAt,
      if (syncedAt != null) 'synced_at': syncedAt,
    });
  }

  SyncQueueCompanion copyWith(
      {Value<int>? id,
      Value<String>? entityType,
      Value<String>? entityId,
      Value<String>? operation,
      Value<String>? payloadJson,
      Value<String>? idempotencyKey,
      Value<String>? status,
      Value<int>? retryCount,
      Value<DateTime>? createdAt,
      Value<DateTime?>? syncedAt}) {
    return SyncQueueCompanion(
      id: id ?? this.id,
      entityType: entityType ?? this.entityType,
      entityId: entityId ?? this.entityId,
      operation: operation ?? this.operation,
      payloadJson: payloadJson ?? this.payloadJson,
      idempotencyKey: idempotencyKey ?? this.idempotencyKey,
      status: status ?? this.status,
      retryCount: retryCount ?? this.retryCount,
      createdAt: createdAt ?? this.createdAt,
      syncedAt: syncedAt ?? this.syncedAt,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<int>(id.value);
    }
    if (entityType.present) {
      map['entity_type'] = Variable<String>(entityType.value);
    }
    if (entityId.present) {
      map['entity_id'] = Variable<String>(entityId.value);
    }
    if (operation.present) {
      map['operation'] = Variable<String>(operation.value);
    }
    if (payloadJson.present) {
      map['payload_json'] = Variable<String>(payloadJson.value);
    }
    if (idempotencyKey.present) {
      map['idempotency_key'] = Variable<String>(idempotencyKey.value);
    }
    if (status.present) {
      map['status'] = Variable<String>(status.value);
    }
    if (retryCount.present) {
      map['retry_count'] = Variable<int>(retryCount.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (syncedAt.present) {
      map['synced_at'] = Variable<DateTime>(syncedAt.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('SyncQueueCompanion(')
          ..write('id: $id, ')
          ..write('entityType: $entityType, ')
          ..write('entityId: $entityId, ')
          ..write('operation: $operation, ')
          ..write('payloadJson: $payloadJson, ')
          ..write('idempotencyKey: $idempotencyKey, ')
          ..write('status: $status, ')
          ..write('retryCount: $retryCount, ')
          ..write('createdAt: $createdAt, ')
          ..write('syncedAt: $syncedAt')
          ..write(')'))
        .toString();
  }
}

class $SecurityEventsTable extends SecurityEvents
    with TableInfo<$SecurityEventsTable, SecurityEvent> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $SecurityEventsTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _businessIdMeta =
      const VerificationMeta('businessId');
  @override
  late final GeneratedColumn<String> businessId = GeneratedColumn<String>(
      'business_id', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _userIdMeta = const VerificationMeta('userId');
  @override
  late final GeneratedColumn<String> userId = GeneratedColumn<String>(
      'user_id', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _eventTypeMeta =
      const VerificationMeta('eventType');
  @override
  late final GeneratedColumn<String> eventType = GeneratedColumn<String>(
      'event_type', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _severityMeta =
      const VerificationMeta('severity');
  @override
  late final GeneratedColumn<String> severity = GeneratedColumn<String>(
      'severity', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _descriptionMeta =
      const VerificationMeta('description');
  @override
  late final GeneratedColumn<String> description = GeneratedColumn<String>(
      'description', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _metadataMeta =
      const VerificationMeta('metadata');
  @override
  late final GeneratedColumn<String> metadata = GeneratedColumn<String>(
      'metadata', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _ipAddressMeta =
      const VerificationMeta('ipAddress');
  @override
  late final GeneratedColumn<String> ipAddress = GeneratedColumn<String>(
      'ip_address', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _userAgentMeta =
      const VerificationMeta('userAgent');
  @override
  late final GeneratedColumn<String> userAgent = GeneratedColumn<String>(
      'user_agent', aliasedName, true,
      type: DriftSqlType.string, requiredDuringInsert: false);
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        businessId,
        userId,
        eventType,
        severity,
        description,
        metadata,
        ipAddress,
        userAgent,
        createdAt
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'security_events';
  @override
  VerificationContext validateIntegrity(Insertable<SecurityEvent> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('business_id')) {
      context.handle(
          _businessIdMeta,
          businessId.isAcceptableOrUnknown(
              data['business_id']!, _businessIdMeta));
    }
    if (data.containsKey('user_id')) {
      context.handle(_userIdMeta,
          userId.isAcceptableOrUnknown(data['user_id']!, _userIdMeta));
    }
    if (data.containsKey('event_type')) {
      context.handle(_eventTypeMeta,
          eventType.isAcceptableOrUnknown(data['event_type']!, _eventTypeMeta));
    } else if (isInserting) {
      context.missing(_eventTypeMeta);
    }
    if (data.containsKey('severity')) {
      context.handle(_severityMeta,
          severity.isAcceptableOrUnknown(data['severity']!, _severityMeta));
    } else if (isInserting) {
      context.missing(_severityMeta);
    }
    if (data.containsKey('description')) {
      context.handle(
          _descriptionMeta,
          description.isAcceptableOrUnknown(
              data['description']!, _descriptionMeta));
    } else if (isInserting) {
      context.missing(_descriptionMeta);
    }
    if (data.containsKey('metadata')) {
      context.handle(_metadataMeta,
          metadata.isAcceptableOrUnknown(data['metadata']!, _metadataMeta));
    }
    if (data.containsKey('ip_address')) {
      context.handle(_ipAddressMeta,
          ipAddress.isAcceptableOrUnknown(data['ip_address']!, _ipAddressMeta));
    }
    if (data.containsKey('user_agent')) {
      context.handle(_userAgentMeta,
          userAgent.isAcceptableOrUnknown(data['user_agent']!, _userAgentMeta));
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  SecurityEvent map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return SecurityEvent(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      businessId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}business_id']),
      userId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}user_id']),
      eventType: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}event_type'])!,
      severity: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}severity'])!,
      description: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}description'])!,
      metadata: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}metadata']),
      ipAddress: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}ip_address']),
      userAgent: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}user_agent']),
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
    );
  }

  @override
  $SecurityEventsTable createAlias(String alias) {
    return $SecurityEventsTable(attachedDatabase, alias);
  }
}

class SecurityEvent extends DataClass implements Insertable<SecurityEvent> {
  final String id;
  final String? businessId;
  final String? userId;
  final String eventType;
  final String severity;
  final String description;
  final String? metadata;
  final String? ipAddress;
  final String? userAgent;
  final DateTime createdAt;
  const SecurityEvent(
      {required this.id,
      this.businessId,
      this.userId,
      required this.eventType,
      required this.severity,
      required this.description,
      this.metadata,
      this.ipAddress,
      this.userAgent,
      required this.createdAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    if (!nullToAbsent || businessId != null) {
      map['business_id'] = Variable<String>(businessId);
    }
    if (!nullToAbsent || userId != null) {
      map['user_id'] = Variable<String>(userId);
    }
    map['event_type'] = Variable<String>(eventType);
    map['severity'] = Variable<String>(severity);
    map['description'] = Variable<String>(description);
    if (!nullToAbsent || metadata != null) {
      map['metadata'] = Variable<String>(metadata);
    }
    if (!nullToAbsent || ipAddress != null) {
      map['ip_address'] = Variable<String>(ipAddress);
    }
    if (!nullToAbsent || userAgent != null) {
      map['user_agent'] = Variable<String>(userAgent);
    }
    map['created_at'] = Variable<DateTime>(createdAt);
    return map;
  }

  SecurityEventsCompanion toCompanion(bool nullToAbsent) {
    return SecurityEventsCompanion(
      id: Value(id),
      businessId: businessId == null && nullToAbsent
          ? const Value.absent()
          : Value(businessId),
      userId:
          userId == null && nullToAbsent ? const Value.absent() : Value(userId),
      eventType: Value(eventType),
      severity: Value(severity),
      description: Value(description),
      metadata: metadata == null && nullToAbsent
          ? const Value.absent()
          : Value(metadata),
      ipAddress: ipAddress == null && nullToAbsent
          ? const Value.absent()
          : Value(ipAddress),
      userAgent: userAgent == null && nullToAbsent
          ? const Value.absent()
          : Value(userAgent),
      createdAt: Value(createdAt),
    );
  }

  factory SecurityEvent.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return SecurityEvent(
      id: serializer.fromJson<String>(json['id']),
      businessId: serializer.fromJson<String?>(json['businessId']),
      userId: serializer.fromJson<String?>(json['userId']),
      eventType: serializer.fromJson<String>(json['eventType']),
      severity: serializer.fromJson<String>(json['severity']),
      description: serializer.fromJson<String>(json['description']),
      metadata: serializer.fromJson<String?>(json['metadata']),
      ipAddress: serializer.fromJson<String?>(json['ipAddress']),
      userAgent: serializer.fromJson<String?>(json['userAgent']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'businessId': serializer.toJson<String?>(businessId),
      'userId': serializer.toJson<String?>(userId),
      'eventType': serializer.toJson<String>(eventType),
      'severity': serializer.toJson<String>(severity),
      'description': serializer.toJson<String>(description),
      'metadata': serializer.toJson<String?>(metadata),
      'ipAddress': serializer.toJson<String?>(ipAddress),
      'userAgent': serializer.toJson<String?>(userAgent),
      'createdAt': serializer.toJson<DateTime>(createdAt),
    };
  }

  SecurityEvent copyWith(
          {String? id,
          Value<String?> businessId = const Value.absent(),
          Value<String?> userId = const Value.absent(),
          String? eventType,
          String? severity,
          String? description,
          Value<String?> metadata = const Value.absent(),
          Value<String?> ipAddress = const Value.absent(),
          Value<String?> userAgent = const Value.absent(),
          DateTime? createdAt}) =>
      SecurityEvent(
        id: id ?? this.id,
        businessId: businessId.present ? businessId.value : this.businessId,
        userId: userId.present ? userId.value : this.userId,
        eventType: eventType ?? this.eventType,
        severity: severity ?? this.severity,
        description: description ?? this.description,
        metadata: metadata.present ? metadata.value : this.metadata,
        ipAddress: ipAddress.present ? ipAddress.value : this.ipAddress,
        userAgent: userAgent.present ? userAgent.value : this.userAgent,
        createdAt: createdAt ?? this.createdAt,
      );
  SecurityEvent copyWithCompanion(SecurityEventsCompanion data) {
    return SecurityEvent(
      id: data.id.present ? data.id.value : this.id,
      businessId:
          data.businessId.present ? data.businessId.value : this.businessId,
      userId: data.userId.present ? data.userId.value : this.userId,
      eventType: data.eventType.present ? data.eventType.value : this.eventType,
      severity: data.severity.present ? data.severity.value : this.severity,
      description:
          data.description.present ? data.description.value : this.description,
      metadata: data.metadata.present ? data.metadata.value : this.metadata,
      ipAddress: data.ipAddress.present ? data.ipAddress.value : this.ipAddress,
      userAgent: data.userAgent.present ? data.userAgent.value : this.userAgent,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('SecurityEvent(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('userId: $userId, ')
          ..write('eventType: $eventType, ')
          ..write('severity: $severity, ')
          ..write('description: $description, ')
          ..write('metadata: $metadata, ')
          ..write('ipAddress: $ipAddress, ')
          ..write('userAgent: $userAgent, ')
          ..write('createdAt: $createdAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(id, businessId, userId, eventType, severity,
      description, metadata, ipAddress, userAgent, createdAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is SecurityEvent &&
          other.id == this.id &&
          other.businessId == this.businessId &&
          other.userId == this.userId &&
          other.eventType == this.eventType &&
          other.severity == this.severity &&
          other.description == this.description &&
          other.metadata == this.metadata &&
          other.ipAddress == this.ipAddress &&
          other.userAgent == this.userAgent &&
          other.createdAt == this.createdAt);
}

class SecurityEventsCompanion extends UpdateCompanion<SecurityEvent> {
  final Value<String> id;
  final Value<String?> businessId;
  final Value<String?> userId;
  final Value<String> eventType;
  final Value<String> severity;
  final Value<String> description;
  final Value<String?> metadata;
  final Value<String?> ipAddress;
  final Value<String?> userAgent;
  final Value<DateTime> createdAt;
  final Value<int> rowid;
  const SecurityEventsCompanion({
    this.id = const Value.absent(),
    this.businessId = const Value.absent(),
    this.userId = const Value.absent(),
    this.eventType = const Value.absent(),
    this.severity = const Value.absent(),
    this.description = const Value.absent(),
    this.metadata = const Value.absent(),
    this.ipAddress = const Value.absent(),
    this.userAgent = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  SecurityEventsCompanion.insert({
    required String id,
    this.businessId = const Value.absent(),
    this.userId = const Value.absent(),
    required String eventType,
    required String severity,
    required String description,
    this.metadata = const Value.absent(),
    this.ipAddress = const Value.absent(),
    this.userAgent = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        eventType = Value(eventType),
        severity = Value(severity),
        description = Value(description);
  static Insertable<SecurityEvent> custom({
    Expression<String>? id,
    Expression<String>? businessId,
    Expression<String>? userId,
    Expression<String>? eventType,
    Expression<String>? severity,
    Expression<String>? description,
    Expression<String>? metadata,
    Expression<String>? ipAddress,
    Expression<String>? userAgent,
    Expression<DateTime>? createdAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (businessId != null) 'business_id': businessId,
      if (userId != null) 'user_id': userId,
      if (eventType != null) 'event_type': eventType,
      if (severity != null) 'severity': severity,
      if (description != null) 'description': description,
      if (metadata != null) 'metadata': metadata,
      if (ipAddress != null) 'ip_address': ipAddress,
      if (userAgent != null) 'user_agent': userAgent,
      if (createdAt != null) 'created_at': createdAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  SecurityEventsCompanion copyWith(
      {Value<String>? id,
      Value<String?>? businessId,
      Value<String?>? userId,
      Value<String>? eventType,
      Value<String>? severity,
      Value<String>? description,
      Value<String?>? metadata,
      Value<String?>? ipAddress,
      Value<String?>? userAgent,
      Value<DateTime>? createdAt,
      Value<int>? rowid}) {
    return SecurityEventsCompanion(
      id: id ?? this.id,
      businessId: businessId ?? this.businessId,
      userId: userId ?? this.userId,
      eventType: eventType ?? this.eventType,
      severity: severity ?? this.severity,
      description: description ?? this.description,
      metadata: metadata ?? this.metadata,
      ipAddress: ipAddress ?? this.ipAddress,
      userAgent: userAgent ?? this.userAgent,
      createdAt: createdAt ?? this.createdAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (businessId.present) {
      map['business_id'] = Variable<String>(businessId.value);
    }
    if (userId.present) {
      map['user_id'] = Variable<String>(userId.value);
    }
    if (eventType.present) {
      map['event_type'] = Variable<String>(eventType.value);
    }
    if (severity.present) {
      map['severity'] = Variable<String>(severity.value);
    }
    if (description.present) {
      map['description'] = Variable<String>(description.value);
    }
    if (metadata.present) {
      map['metadata'] = Variable<String>(metadata.value);
    }
    if (ipAddress.present) {
      map['ip_address'] = Variable<String>(ipAddress.value);
    }
    if (userAgent.present) {
      map['user_agent'] = Variable<String>(userAgent.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('SecurityEventsCompanion(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('userId: $userId, ')
          ..write('eventType: $eventType, ')
          ..write('severity: $severity, ')
          ..write('description: $description, ')
          ..write('metadata: $metadata, ')
          ..write('ipAddress: $ipAddress, ')
          ..write('userAgent: $userAgent, ')
          ..write('createdAt: $createdAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $ReputationScoresTable extends ReputationScores
    with TableInfo<$ReputationScoresTable, ReputationScore> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $ReputationScoresTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
      'id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _businessIdMeta =
      const VerificationMeta('businessId');
  @override
  late final GeneratedColumn<String> businessId = GeneratedColumn<String>(
      'business_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _userIdMeta = const VerificationMeta('userId');
  @override
  late final GeneratedColumn<String> userId = GeneratedColumn<String>(
      'user_id', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _roleMeta = const VerificationMeta('role');
  @override
  late final GeneratedColumn<String> role = GeneratedColumn<String>(
      'role', aliasedName, false,
      type: DriftSqlType.string, requiredDuringInsert: true);
  static const VerificationMeta _paymentPunctualityMeta =
      const VerificationMeta('paymentPunctuality');
  @override
  late final GeneratedColumn<double> paymentPunctuality =
      GeneratedColumn<double>('payment_punctuality', aliasedName, false,
          type: DriftSqlType.double,
          requiredDuringInsert: false,
          defaultValue: const Constant(0.0));
  static const VerificationMeta _conversionRateMeta =
      const VerificationMeta('conversionRate');
  @override
  late final GeneratedColumn<double> conversionRate = GeneratedColumn<double>(
      'conversion_rate', aliasedName, false,
      type: DriftSqlType.double,
      requiredDuringInsert: false,
      defaultValue: const Constant(0.0));
  static const VerificationMeta _closureRateMeta =
      const VerificationMeta('closureRate');
  @override
  late final GeneratedColumn<double> closureRate = GeneratedColumn<double>(
      'closure_rate', aliasedName, false,
      type: DriftSqlType.double,
      requiredDuringInsert: false,
      defaultValue: const Constant(0.0));
  static const VerificationMeta _avgResponseTimeMeta =
      const VerificationMeta('avgResponseTime');
  @override
  late final GeneratedColumn<int> avgResponseTime = GeneratedColumn<int>(
      'avg_response_time', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));
  static const VerificationMeta _totalOrdersMeta =
      const VerificationMeta('totalOrders');
  @override
  late final GeneratedColumn<int> totalOrders = GeneratedColumn<int>(
      'total_orders', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));
  static const VerificationMeta _completedOrdersMeta =
      const VerificationMeta('completedOrders');
  @override
  late final GeneratedColumn<int> completedOrders = GeneratedColumn<int>(
      'completed_orders', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));
  static const VerificationMeta _expiredOrdersMeta =
      const VerificationMeta('expiredOrders');
  @override
  late final GeneratedColumn<int> expiredOrders = GeneratedColumn<int>(
      'expired_orders', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));
  static const VerificationMeta _disputedSettlementsMeta =
      const VerificationMeta('disputedSettlements');
  @override
  late final GeneratedColumn<int> disputedSettlements = GeneratedColumn<int>(
      'disputed_settlements', aliasedName, false,
      type: DriftSqlType.int,
      requiredDuringInsert: false,
      defaultValue: const Constant(0));
  static const VerificationMeta _calculatedAtMeta =
      const VerificationMeta('calculatedAt');
  @override
  late final GeneratedColumn<DateTime> calculatedAt = GeneratedColumn<DateTime>(
      'calculated_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _createdAtMeta =
      const VerificationMeta('createdAt');
  @override
  late final GeneratedColumn<DateTime> createdAt = GeneratedColumn<DateTime>(
      'created_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  static const VerificationMeta _updatedAtMeta =
      const VerificationMeta('updatedAt');
  @override
  late final GeneratedColumn<DateTime> updatedAt = GeneratedColumn<DateTime>(
      'updated_at', aliasedName, false,
      type: DriftSqlType.dateTime,
      requiredDuringInsert: false,
      defaultValue: currentDateAndTime);
  @override
  List<GeneratedColumn> get $columns => [
        id,
        businessId,
        userId,
        role,
        paymentPunctuality,
        conversionRate,
        closureRate,
        avgResponseTime,
        totalOrders,
        completedOrders,
        expiredOrders,
        disputedSettlements,
        calculatedAt,
        createdAt,
        updatedAt
      ];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'reputation_scores';
  @override
  VerificationContext validateIntegrity(Insertable<ReputationScore> instance,
      {bool isInserting = false}) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    if (data.containsKey('business_id')) {
      context.handle(
          _businessIdMeta,
          businessId.isAcceptableOrUnknown(
              data['business_id']!, _businessIdMeta));
    } else if (isInserting) {
      context.missing(_businessIdMeta);
    }
    if (data.containsKey('user_id')) {
      context.handle(_userIdMeta,
          userId.isAcceptableOrUnknown(data['user_id']!, _userIdMeta));
    } else if (isInserting) {
      context.missing(_userIdMeta);
    }
    if (data.containsKey('role')) {
      context.handle(
          _roleMeta, role.isAcceptableOrUnknown(data['role']!, _roleMeta));
    } else if (isInserting) {
      context.missing(_roleMeta);
    }
    if (data.containsKey('payment_punctuality')) {
      context.handle(
          _paymentPunctualityMeta,
          paymentPunctuality.isAcceptableOrUnknown(
              data['payment_punctuality']!, _paymentPunctualityMeta));
    }
    if (data.containsKey('conversion_rate')) {
      context.handle(
          _conversionRateMeta,
          conversionRate.isAcceptableOrUnknown(
              data['conversion_rate']!, _conversionRateMeta));
    }
    if (data.containsKey('closure_rate')) {
      context.handle(
          _closureRateMeta,
          closureRate.isAcceptableOrUnknown(
              data['closure_rate']!, _closureRateMeta));
    }
    if (data.containsKey('avg_response_time')) {
      context.handle(
          _avgResponseTimeMeta,
          avgResponseTime.isAcceptableOrUnknown(
              data['avg_response_time']!, _avgResponseTimeMeta));
    }
    if (data.containsKey('total_orders')) {
      context.handle(
          _totalOrdersMeta,
          totalOrders.isAcceptableOrUnknown(
              data['total_orders']!, _totalOrdersMeta));
    }
    if (data.containsKey('completed_orders')) {
      context.handle(
          _completedOrdersMeta,
          completedOrders.isAcceptableOrUnknown(
              data['completed_orders']!, _completedOrdersMeta));
    }
    if (data.containsKey('expired_orders')) {
      context.handle(
          _expiredOrdersMeta,
          expiredOrders.isAcceptableOrUnknown(
              data['expired_orders']!, _expiredOrdersMeta));
    }
    if (data.containsKey('disputed_settlements')) {
      context.handle(
          _disputedSettlementsMeta,
          disputedSettlements.isAcceptableOrUnknown(
              data['disputed_settlements']!, _disputedSettlementsMeta));
    }
    if (data.containsKey('calculated_at')) {
      context.handle(
          _calculatedAtMeta,
          calculatedAt.isAcceptableOrUnknown(
              data['calculated_at']!, _calculatedAtMeta));
    }
    if (data.containsKey('created_at')) {
      context.handle(_createdAtMeta,
          createdAt.isAcceptableOrUnknown(data['created_at']!, _createdAtMeta));
    }
    if (data.containsKey('updated_at')) {
      context.handle(_updatedAtMeta,
          updatedAt.isAcceptableOrUnknown(data['updated_at']!, _updatedAtMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  ReputationScore map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return ReputationScore(
      id: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}id'])!,
      businessId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}business_id'])!,
      userId: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}user_id'])!,
      role: attachedDatabase.typeMapping
          .read(DriftSqlType.string, data['${effectivePrefix}role'])!,
      paymentPunctuality: attachedDatabase.typeMapping.read(
          DriftSqlType.double, data['${effectivePrefix}payment_punctuality'])!,
      conversionRate: attachedDatabase.typeMapping.read(
          DriftSqlType.double, data['${effectivePrefix}conversion_rate'])!,
      closureRate: attachedDatabase.typeMapping
          .read(DriftSqlType.double, data['${effectivePrefix}closure_rate'])!,
      avgResponseTime: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}avg_response_time'])!,
      totalOrders: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}total_orders'])!,
      completedOrders: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}completed_orders'])!,
      expiredOrders: attachedDatabase.typeMapping
          .read(DriftSqlType.int, data['${effectivePrefix}expired_orders'])!,
      disputedSettlements: attachedDatabase.typeMapping.read(
          DriftSqlType.int, data['${effectivePrefix}disputed_settlements'])!,
      calculatedAt: attachedDatabase.typeMapping.read(
          DriftSqlType.dateTime, data['${effectivePrefix}calculated_at'])!,
      createdAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}created_at'])!,
      updatedAt: attachedDatabase.typeMapping
          .read(DriftSqlType.dateTime, data['${effectivePrefix}updated_at'])!,
    );
  }

  @override
  $ReputationScoresTable createAlias(String alias) {
    return $ReputationScoresTable(attachedDatabase, alias);
  }
}

class ReputationScore extends DataClass implements Insertable<ReputationScore> {
  final String id;
  final String businessId;
  final String userId;
  final String role;
  final double paymentPunctuality;
  final double conversionRate;
  final double closureRate;
  final int avgResponseTime;
  final int totalOrders;
  final int completedOrders;
  final int expiredOrders;
  final int disputedSettlements;
  final DateTime calculatedAt;
  final DateTime createdAt;
  final DateTime updatedAt;
  const ReputationScore(
      {required this.id,
      required this.businessId,
      required this.userId,
      required this.role,
      required this.paymentPunctuality,
      required this.conversionRate,
      required this.closureRate,
      required this.avgResponseTime,
      required this.totalOrders,
      required this.completedOrders,
      required this.expiredOrders,
      required this.disputedSettlements,
      required this.calculatedAt,
      required this.createdAt,
      required this.updatedAt});
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['id'] = Variable<String>(id);
    map['business_id'] = Variable<String>(businessId);
    map['user_id'] = Variable<String>(userId);
    map['role'] = Variable<String>(role);
    map['payment_punctuality'] = Variable<double>(paymentPunctuality);
    map['conversion_rate'] = Variable<double>(conversionRate);
    map['closure_rate'] = Variable<double>(closureRate);
    map['avg_response_time'] = Variable<int>(avgResponseTime);
    map['total_orders'] = Variable<int>(totalOrders);
    map['completed_orders'] = Variable<int>(completedOrders);
    map['expired_orders'] = Variable<int>(expiredOrders);
    map['disputed_settlements'] = Variable<int>(disputedSettlements);
    map['calculated_at'] = Variable<DateTime>(calculatedAt);
    map['created_at'] = Variable<DateTime>(createdAt);
    map['updated_at'] = Variable<DateTime>(updatedAt);
    return map;
  }

  ReputationScoresCompanion toCompanion(bool nullToAbsent) {
    return ReputationScoresCompanion(
      id: Value(id),
      businessId: Value(businessId),
      userId: Value(userId),
      role: Value(role),
      paymentPunctuality: Value(paymentPunctuality),
      conversionRate: Value(conversionRate),
      closureRate: Value(closureRate),
      avgResponseTime: Value(avgResponseTime),
      totalOrders: Value(totalOrders),
      completedOrders: Value(completedOrders),
      expiredOrders: Value(expiredOrders),
      disputedSettlements: Value(disputedSettlements),
      calculatedAt: Value(calculatedAt),
      createdAt: Value(createdAt),
      updatedAt: Value(updatedAt),
    );
  }

  factory ReputationScore.fromJson(Map<String, dynamic> json,
      {ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return ReputationScore(
      id: serializer.fromJson<String>(json['id']),
      businessId: serializer.fromJson<String>(json['businessId']),
      userId: serializer.fromJson<String>(json['userId']),
      role: serializer.fromJson<String>(json['role']),
      paymentPunctuality:
          serializer.fromJson<double>(json['paymentPunctuality']),
      conversionRate: serializer.fromJson<double>(json['conversionRate']),
      closureRate: serializer.fromJson<double>(json['closureRate']),
      avgResponseTime: serializer.fromJson<int>(json['avgResponseTime']),
      totalOrders: serializer.fromJson<int>(json['totalOrders']),
      completedOrders: serializer.fromJson<int>(json['completedOrders']),
      expiredOrders: serializer.fromJson<int>(json['expiredOrders']),
      disputedSettlements:
          serializer.fromJson<int>(json['disputedSettlements']),
      calculatedAt: serializer.fromJson<DateTime>(json['calculatedAt']),
      createdAt: serializer.fromJson<DateTime>(json['createdAt']),
      updatedAt: serializer.fromJson<DateTime>(json['updatedAt']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'id': serializer.toJson<String>(id),
      'businessId': serializer.toJson<String>(businessId),
      'userId': serializer.toJson<String>(userId),
      'role': serializer.toJson<String>(role),
      'paymentPunctuality': serializer.toJson<double>(paymentPunctuality),
      'conversionRate': serializer.toJson<double>(conversionRate),
      'closureRate': serializer.toJson<double>(closureRate),
      'avgResponseTime': serializer.toJson<int>(avgResponseTime),
      'totalOrders': serializer.toJson<int>(totalOrders),
      'completedOrders': serializer.toJson<int>(completedOrders),
      'expiredOrders': serializer.toJson<int>(expiredOrders),
      'disputedSettlements': serializer.toJson<int>(disputedSettlements),
      'calculatedAt': serializer.toJson<DateTime>(calculatedAt),
      'createdAt': serializer.toJson<DateTime>(createdAt),
      'updatedAt': serializer.toJson<DateTime>(updatedAt),
    };
  }

  ReputationScore copyWith(
          {String? id,
          String? businessId,
          String? userId,
          String? role,
          double? paymentPunctuality,
          double? conversionRate,
          double? closureRate,
          int? avgResponseTime,
          int? totalOrders,
          int? completedOrders,
          int? expiredOrders,
          int? disputedSettlements,
          DateTime? calculatedAt,
          DateTime? createdAt,
          DateTime? updatedAt}) =>
      ReputationScore(
        id: id ?? this.id,
        businessId: businessId ?? this.businessId,
        userId: userId ?? this.userId,
        role: role ?? this.role,
        paymentPunctuality: paymentPunctuality ?? this.paymentPunctuality,
        conversionRate: conversionRate ?? this.conversionRate,
        closureRate: closureRate ?? this.closureRate,
        avgResponseTime: avgResponseTime ?? this.avgResponseTime,
        totalOrders: totalOrders ?? this.totalOrders,
        completedOrders: completedOrders ?? this.completedOrders,
        expiredOrders: expiredOrders ?? this.expiredOrders,
        disputedSettlements: disputedSettlements ?? this.disputedSettlements,
        calculatedAt: calculatedAt ?? this.calculatedAt,
        createdAt: createdAt ?? this.createdAt,
        updatedAt: updatedAt ?? this.updatedAt,
      );
  ReputationScore copyWithCompanion(ReputationScoresCompanion data) {
    return ReputationScore(
      id: data.id.present ? data.id.value : this.id,
      businessId:
          data.businessId.present ? data.businessId.value : this.businessId,
      userId: data.userId.present ? data.userId.value : this.userId,
      role: data.role.present ? data.role.value : this.role,
      paymentPunctuality: data.paymentPunctuality.present
          ? data.paymentPunctuality.value
          : this.paymentPunctuality,
      conversionRate: data.conversionRate.present
          ? data.conversionRate.value
          : this.conversionRate,
      closureRate:
          data.closureRate.present ? data.closureRate.value : this.closureRate,
      avgResponseTime: data.avgResponseTime.present
          ? data.avgResponseTime.value
          : this.avgResponseTime,
      totalOrders:
          data.totalOrders.present ? data.totalOrders.value : this.totalOrders,
      completedOrders: data.completedOrders.present
          ? data.completedOrders.value
          : this.completedOrders,
      expiredOrders: data.expiredOrders.present
          ? data.expiredOrders.value
          : this.expiredOrders,
      disputedSettlements: data.disputedSettlements.present
          ? data.disputedSettlements.value
          : this.disputedSettlements,
      calculatedAt: data.calculatedAt.present
          ? data.calculatedAt.value
          : this.calculatedAt,
      createdAt: data.createdAt.present ? data.createdAt.value : this.createdAt,
      updatedAt: data.updatedAt.present ? data.updatedAt.value : this.updatedAt,
    );
  }

  @override
  String toString() {
    return (StringBuffer('ReputationScore(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('userId: $userId, ')
          ..write('role: $role, ')
          ..write('paymentPunctuality: $paymentPunctuality, ')
          ..write('conversionRate: $conversionRate, ')
          ..write('closureRate: $closureRate, ')
          ..write('avgResponseTime: $avgResponseTime, ')
          ..write('totalOrders: $totalOrders, ')
          ..write('completedOrders: $completedOrders, ')
          ..write('expiredOrders: $expiredOrders, ')
          ..write('disputedSettlements: $disputedSettlements, ')
          ..write('calculatedAt: $calculatedAt, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(
      id,
      businessId,
      userId,
      role,
      paymentPunctuality,
      conversionRate,
      closureRate,
      avgResponseTime,
      totalOrders,
      completedOrders,
      expiredOrders,
      disputedSettlements,
      calculatedAt,
      createdAt,
      updatedAt);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is ReputationScore &&
          other.id == this.id &&
          other.businessId == this.businessId &&
          other.userId == this.userId &&
          other.role == this.role &&
          other.paymentPunctuality == this.paymentPunctuality &&
          other.conversionRate == this.conversionRate &&
          other.closureRate == this.closureRate &&
          other.avgResponseTime == this.avgResponseTime &&
          other.totalOrders == this.totalOrders &&
          other.completedOrders == this.completedOrders &&
          other.expiredOrders == this.expiredOrders &&
          other.disputedSettlements == this.disputedSettlements &&
          other.calculatedAt == this.calculatedAt &&
          other.createdAt == this.createdAt &&
          other.updatedAt == this.updatedAt);
}

class ReputationScoresCompanion extends UpdateCompanion<ReputationScore> {
  final Value<String> id;
  final Value<String> businessId;
  final Value<String> userId;
  final Value<String> role;
  final Value<double> paymentPunctuality;
  final Value<double> conversionRate;
  final Value<double> closureRate;
  final Value<int> avgResponseTime;
  final Value<int> totalOrders;
  final Value<int> completedOrders;
  final Value<int> expiredOrders;
  final Value<int> disputedSettlements;
  final Value<DateTime> calculatedAt;
  final Value<DateTime> createdAt;
  final Value<DateTime> updatedAt;
  final Value<int> rowid;
  const ReputationScoresCompanion({
    this.id = const Value.absent(),
    this.businessId = const Value.absent(),
    this.userId = const Value.absent(),
    this.role = const Value.absent(),
    this.paymentPunctuality = const Value.absent(),
    this.conversionRate = const Value.absent(),
    this.closureRate = const Value.absent(),
    this.avgResponseTime = const Value.absent(),
    this.totalOrders = const Value.absent(),
    this.completedOrders = const Value.absent(),
    this.expiredOrders = const Value.absent(),
    this.disputedSettlements = const Value.absent(),
    this.calculatedAt = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  ReputationScoresCompanion.insert({
    required String id,
    required String businessId,
    required String userId,
    required String role,
    this.paymentPunctuality = const Value.absent(),
    this.conversionRate = const Value.absent(),
    this.closureRate = const Value.absent(),
    this.avgResponseTime = const Value.absent(),
    this.totalOrders = const Value.absent(),
    this.completedOrders = const Value.absent(),
    this.expiredOrders = const Value.absent(),
    this.disputedSettlements = const Value.absent(),
    this.calculatedAt = const Value.absent(),
    this.createdAt = const Value.absent(),
    this.updatedAt = const Value.absent(),
    this.rowid = const Value.absent(),
  })  : id = Value(id),
        businessId = Value(businessId),
        userId = Value(userId),
        role = Value(role);
  static Insertable<ReputationScore> custom({
    Expression<String>? id,
    Expression<String>? businessId,
    Expression<String>? userId,
    Expression<String>? role,
    Expression<double>? paymentPunctuality,
    Expression<double>? conversionRate,
    Expression<double>? closureRate,
    Expression<int>? avgResponseTime,
    Expression<int>? totalOrders,
    Expression<int>? completedOrders,
    Expression<int>? expiredOrders,
    Expression<int>? disputedSettlements,
    Expression<DateTime>? calculatedAt,
    Expression<DateTime>? createdAt,
    Expression<DateTime>? updatedAt,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (id != null) 'id': id,
      if (businessId != null) 'business_id': businessId,
      if (userId != null) 'user_id': userId,
      if (role != null) 'role': role,
      if (paymentPunctuality != null) 'payment_punctuality': paymentPunctuality,
      if (conversionRate != null) 'conversion_rate': conversionRate,
      if (closureRate != null) 'closure_rate': closureRate,
      if (avgResponseTime != null) 'avg_response_time': avgResponseTime,
      if (totalOrders != null) 'total_orders': totalOrders,
      if (completedOrders != null) 'completed_orders': completedOrders,
      if (expiredOrders != null) 'expired_orders': expiredOrders,
      if (disputedSettlements != null)
        'disputed_settlements': disputedSettlements,
      if (calculatedAt != null) 'calculated_at': calculatedAt,
      if (createdAt != null) 'created_at': createdAt,
      if (updatedAt != null) 'updated_at': updatedAt,
      if (rowid != null) 'rowid': rowid,
    });
  }

  ReputationScoresCompanion copyWith(
      {Value<String>? id,
      Value<String>? businessId,
      Value<String>? userId,
      Value<String>? role,
      Value<double>? paymentPunctuality,
      Value<double>? conversionRate,
      Value<double>? closureRate,
      Value<int>? avgResponseTime,
      Value<int>? totalOrders,
      Value<int>? completedOrders,
      Value<int>? expiredOrders,
      Value<int>? disputedSettlements,
      Value<DateTime>? calculatedAt,
      Value<DateTime>? createdAt,
      Value<DateTime>? updatedAt,
      Value<int>? rowid}) {
    return ReputationScoresCompanion(
      id: id ?? this.id,
      businessId: businessId ?? this.businessId,
      userId: userId ?? this.userId,
      role: role ?? this.role,
      paymentPunctuality: paymentPunctuality ?? this.paymentPunctuality,
      conversionRate: conversionRate ?? this.conversionRate,
      closureRate: closureRate ?? this.closureRate,
      avgResponseTime: avgResponseTime ?? this.avgResponseTime,
      totalOrders: totalOrders ?? this.totalOrders,
      completedOrders: completedOrders ?? this.completedOrders,
      expiredOrders: expiredOrders ?? this.expiredOrders,
      disputedSettlements: disputedSettlements ?? this.disputedSettlements,
      calculatedAt: calculatedAt ?? this.calculatedAt,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (businessId.present) {
      map['business_id'] = Variable<String>(businessId.value);
    }
    if (userId.present) {
      map['user_id'] = Variable<String>(userId.value);
    }
    if (role.present) {
      map['role'] = Variable<String>(role.value);
    }
    if (paymentPunctuality.present) {
      map['payment_punctuality'] = Variable<double>(paymentPunctuality.value);
    }
    if (conversionRate.present) {
      map['conversion_rate'] = Variable<double>(conversionRate.value);
    }
    if (closureRate.present) {
      map['closure_rate'] = Variable<double>(closureRate.value);
    }
    if (avgResponseTime.present) {
      map['avg_response_time'] = Variable<int>(avgResponseTime.value);
    }
    if (totalOrders.present) {
      map['total_orders'] = Variable<int>(totalOrders.value);
    }
    if (completedOrders.present) {
      map['completed_orders'] = Variable<int>(completedOrders.value);
    }
    if (expiredOrders.present) {
      map['expired_orders'] = Variable<int>(expiredOrders.value);
    }
    if (disputedSettlements.present) {
      map['disputed_settlements'] = Variable<int>(disputedSettlements.value);
    }
    if (calculatedAt.present) {
      map['calculated_at'] = Variable<DateTime>(calculatedAt.value);
    }
    if (createdAt.present) {
      map['created_at'] = Variable<DateTime>(createdAt.value);
    }
    if (updatedAt.present) {
      map['updated_at'] = Variable<DateTime>(updatedAt.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('ReputationScoresCompanion(')
          ..write('id: $id, ')
          ..write('businessId: $businessId, ')
          ..write('userId: $userId, ')
          ..write('role: $role, ')
          ..write('paymentPunctuality: $paymentPunctuality, ')
          ..write('conversionRate: $conversionRate, ')
          ..write('closureRate: $closureRate, ')
          ..write('avgResponseTime: $avgResponseTime, ')
          ..write('totalOrders: $totalOrders, ')
          ..write('completedOrders: $completedOrders, ')
          ..write('expiredOrders: $expiredOrders, ')
          ..write('disputedSettlements: $disputedSettlements, ')
          ..write('calculatedAt: $calculatedAt, ')
          ..write('createdAt: $createdAt, ')
          ..write('updatedAt: $updatedAt, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

abstract class _$AppDatabase extends GeneratedDatabase {
  _$AppDatabase(QueryExecutor e) : super(e);
  $AppDatabaseManager get managers => $AppDatabaseManager(this);
  late final $UsersTable users = $UsersTable(this);
  late final $BusinessesTable businesses = $BusinessesTable(this);
  late final $BusinessMembersTable businessMembers =
      $BusinessMembersTable(this);
  late final $ItemsTable items = $ItemsTable(this);
  late final $OrdersTable orders = $OrdersTable(this);
  late final $OrderItemsTable orderItems = $OrderItemsTable(this);
  late final $OrderEventsTable orderEvents = $OrderEventsTable(this);
  late final $WalletsTable wallets = $WalletsTable(this);
  late final $WalletTransactionsTable walletTransactions =
      $WalletTransactionsTable(this);
  late final $SettlementsTable settlements = $SettlementsTable(this);
  late final $ChatThreadsTable chatThreads = $ChatThreadsTable(this);
  late final $ChatParticipantsTable chatParticipants =
      $ChatParticipantsTable(this);
  late final $ChatMessagesTable chatMessages = $ChatMessagesTable(this);
  late final $BroadcastMessagesTable broadcastMessages =
      $BroadcastMessagesTable(this);
  late final $SyncQueueTable syncQueue = $SyncQueueTable(this);
  late final $SecurityEventsTable securityEvents = $SecurityEventsTable(this);
  late final $ReputationScoresTable reputationScores =
      $ReputationScoresTable(this);
  @override
  Iterable<TableInfo<Table, Object?>> get allTables =>
      allSchemaEntities.whereType<TableInfo<Table, Object?>>();
  @override
  List<DatabaseSchemaEntity> get allSchemaEntities => [
        users,
        businesses,
        businessMembers,
        items,
        orders,
        orderItems,
        orderEvents,
        wallets,
        walletTransactions,
        settlements,
        chatThreads,
        chatParticipants,
        chatMessages,
        broadcastMessages,
        syncQueue,
        securityEvents,
        reputationScores
      ];
}

typedef $$UsersTableCreateCompanionBuilder = UsersCompanion Function({
  required String id,
  Value<String?> email,
  Value<String?> phone,
  Value<String?> passwordHash,
  required String fullName,
  Value<String?> avatarUrl,
  Value<bool> isActive,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});
typedef $$UsersTableUpdateCompanionBuilder = UsersCompanion Function({
  Value<String> id,
  Value<String?> email,
  Value<String?> phone,
  Value<String?> passwordHash,
  Value<String> fullName,
  Value<String?> avatarUrl,
  Value<bool> isActive,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});

class $$UsersTableFilterComposer extends Composer<_$AppDatabase, $UsersTable> {
  $$UsersTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get email => $composableBuilder(
      column: $table.email, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get phone => $composableBuilder(
      column: $table.phone, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get passwordHash => $composableBuilder(
      column: $table.passwordHash, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get fullName => $composableBuilder(
      column: $table.fullName, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get avatarUrl => $composableBuilder(
      column: $table.avatarUrl, builder: (column) => ColumnFilters(column));

  ColumnFilters<bool> get isActive => $composableBuilder(
      column: $table.isActive, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnFilters(column));
}

class $$UsersTableOrderingComposer
    extends Composer<_$AppDatabase, $UsersTable> {
  $$UsersTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get email => $composableBuilder(
      column: $table.email, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get phone => $composableBuilder(
      column: $table.phone, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get passwordHash => $composableBuilder(
      column: $table.passwordHash,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get fullName => $composableBuilder(
      column: $table.fullName, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get avatarUrl => $composableBuilder(
      column: $table.avatarUrl, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<bool> get isActive => $composableBuilder(
      column: $table.isActive, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnOrderings(column));
}

class $$UsersTableAnnotationComposer
    extends Composer<_$AppDatabase, $UsersTable> {
  $$UsersTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get email =>
      $composableBuilder(column: $table.email, builder: (column) => column);

  GeneratedColumn<String> get phone =>
      $composableBuilder(column: $table.phone, builder: (column) => column);

  GeneratedColumn<String> get passwordHash => $composableBuilder(
      column: $table.passwordHash, builder: (column) => column);

  GeneratedColumn<String> get fullName =>
      $composableBuilder(column: $table.fullName, builder: (column) => column);

  GeneratedColumn<String> get avatarUrl =>
      $composableBuilder(column: $table.avatarUrl, builder: (column) => column);

  GeneratedColumn<bool> get isActive =>
      $composableBuilder(column: $table.isActive, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);

  GeneratedColumn<DateTime> get updatedAt =>
      $composableBuilder(column: $table.updatedAt, builder: (column) => column);
}

class $$UsersTableTableManager extends RootTableManager<
    _$AppDatabase,
    $UsersTable,
    User,
    $$UsersTableFilterComposer,
    $$UsersTableOrderingComposer,
    $$UsersTableAnnotationComposer,
    $$UsersTableCreateCompanionBuilder,
    $$UsersTableUpdateCompanionBuilder,
    (User, BaseReferences<_$AppDatabase, $UsersTable, User>),
    User,
    PrefetchHooks Function()> {
  $$UsersTableTableManager(_$AppDatabase db, $UsersTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$UsersTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$UsersTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$UsersTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String?> email = const Value.absent(),
            Value<String?> phone = const Value.absent(),
            Value<String?> passwordHash = const Value.absent(),
            Value<String> fullName = const Value.absent(),
            Value<String?> avatarUrl = const Value.absent(),
            Value<bool> isActive = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              UsersCompanion(
            id: id,
            email: email,
            phone: phone,
            passwordHash: passwordHash,
            fullName: fullName,
            avatarUrl: avatarUrl,
            isActive: isActive,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            Value<String?> email = const Value.absent(),
            Value<String?> phone = const Value.absent(),
            Value<String?> passwordHash = const Value.absent(),
            required String fullName,
            Value<String?> avatarUrl = const Value.absent(),
            Value<bool> isActive = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              UsersCompanion.insert(
            id: id,
            email: email,
            phone: phone,
            passwordHash: passwordHash,
            fullName: fullName,
            avatarUrl: avatarUrl,
            isActive: isActive,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$UsersTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $UsersTable,
    User,
    $$UsersTableFilterComposer,
    $$UsersTableOrderingComposer,
    $$UsersTableAnnotationComposer,
    $$UsersTableCreateCompanionBuilder,
    $$UsersTableUpdateCompanionBuilder,
    (User, BaseReferences<_$AppDatabase, $UsersTable, User>),
    User,
    PrefetchHooks Function()>;
typedef $$BusinessesTableCreateCompanionBuilder = BusinessesCompanion Function({
  required String id,
  required String name,
  required String slug,
  Value<String?> description,
  Value<String?> logoUrl,
  Value<String?> coverUrl,
  Value<String?> address,
  Value<double?> latitude,
  Value<double?> longitude,
  Value<String?> phone,
  Value<String?> email,
  Value<String?> website,
  Value<String> timezone,
  required String currencyList,
  Value<int> defaultTtlMinutes,
  Value<int> guaranteeDays,
  Value<String> catalogVisibility,
  Value<bool> isActive,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});
typedef $$BusinessesTableUpdateCompanionBuilder = BusinessesCompanion Function({
  Value<String> id,
  Value<String> name,
  Value<String> slug,
  Value<String?> description,
  Value<String?> logoUrl,
  Value<String?> coverUrl,
  Value<String?> address,
  Value<double?> latitude,
  Value<double?> longitude,
  Value<String?> phone,
  Value<String?> email,
  Value<String?> website,
  Value<String> timezone,
  Value<String> currencyList,
  Value<int> defaultTtlMinutes,
  Value<int> guaranteeDays,
  Value<String> catalogVisibility,
  Value<bool> isActive,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});

class $$BusinessesTableFilterComposer
    extends Composer<_$AppDatabase, $BusinessesTable> {
  $$BusinessesTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get name => $composableBuilder(
      column: $table.name, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get slug => $composableBuilder(
      column: $table.slug, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get description => $composableBuilder(
      column: $table.description, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get logoUrl => $composableBuilder(
      column: $table.logoUrl, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get coverUrl => $composableBuilder(
      column: $table.coverUrl, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get address => $composableBuilder(
      column: $table.address, builder: (column) => ColumnFilters(column));

  ColumnFilters<double> get latitude => $composableBuilder(
      column: $table.latitude, builder: (column) => ColumnFilters(column));

  ColumnFilters<double> get longitude => $composableBuilder(
      column: $table.longitude, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get phone => $composableBuilder(
      column: $table.phone, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get email => $composableBuilder(
      column: $table.email, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get website => $composableBuilder(
      column: $table.website, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get timezone => $composableBuilder(
      column: $table.timezone, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get currencyList => $composableBuilder(
      column: $table.currencyList, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get defaultTtlMinutes => $composableBuilder(
      column: $table.defaultTtlMinutes,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get guaranteeDays => $composableBuilder(
      column: $table.guaranteeDays, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get catalogVisibility => $composableBuilder(
      column: $table.catalogVisibility,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<bool> get isActive => $composableBuilder(
      column: $table.isActive, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnFilters(column));
}

class $$BusinessesTableOrderingComposer
    extends Composer<_$AppDatabase, $BusinessesTable> {
  $$BusinessesTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get name => $composableBuilder(
      column: $table.name, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get slug => $composableBuilder(
      column: $table.slug, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get description => $composableBuilder(
      column: $table.description, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get logoUrl => $composableBuilder(
      column: $table.logoUrl, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get coverUrl => $composableBuilder(
      column: $table.coverUrl, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get address => $composableBuilder(
      column: $table.address, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<double> get latitude => $composableBuilder(
      column: $table.latitude, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<double> get longitude => $composableBuilder(
      column: $table.longitude, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get phone => $composableBuilder(
      column: $table.phone, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get email => $composableBuilder(
      column: $table.email, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get website => $composableBuilder(
      column: $table.website, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get timezone => $composableBuilder(
      column: $table.timezone, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get currencyList => $composableBuilder(
      column: $table.currencyList,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get defaultTtlMinutes => $composableBuilder(
      column: $table.defaultTtlMinutes,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get guaranteeDays => $composableBuilder(
      column: $table.guaranteeDays,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get catalogVisibility => $composableBuilder(
      column: $table.catalogVisibility,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<bool> get isActive => $composableBuilder(
      column: $table.isActive, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnOrderings(column));
}

class $$BusinessesTableAnnotationComposer
    extends Composer<_$AppDatabase, $BusinessesTable> {
  $$BusinessesTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get name =>
      $composableBuilder(column: $table.name, builder: (column) => column);

  GeneratedColumn<String> get slug =>
      $composableBuilder(column: $table.slug, builder: (column) => column);

  GeneratedColumn<String> get description => $composableBuilder(
      column: $table.description, builder: (column) => column);

  GeneratedColumn<String> get logoUrl =>
      $composableBuilder(column: $table.logoUrl, builder: (column) => column);

  GeneratedColumn<String> get coverUrl =>
      $composableBuilder(column: $table.coverUrl, builder: (column) => column);

  GeneratedColumn<String> get address =>
      $composableBuilder(column: $table.address, builder: (column) => column);

  GeneratedColumn<double> get latitude =>
      $composableBuilder(column: $table.latitude, builder: (column) => column);

  GeneratedColumn<double> get longitude =>
      $composableBuilder(column: $table.longitude, builder: (column) => column);

  GeneratedColumn<String> get phone =>
      $composableBuilder(column: $table.phone, builder: (column) => column);

  GeneratedColumn<String> get email =>
      $composableBuilder(column: $table.email, builder: (column) => column);

  GeneratedColumn<String> get website =>
      $composableBuilder(column: $table.website, builder: (column) => column);

  GeneratedColumn<String> get timezone =>
      $composableBuilder(column: $table.timezone, builder: (column) => column);

  GeneratedColumn<String> get currencyList => $composableBuilder(
      column: $table.currencyList, builder: (column) => column);

  GeneratedColumn<int> get defaultTtlMinutes => $composableBuilder(
      column: $table.defaultTtlMinutes, builder: (column) => column);

  GeneratedColumn<int> get guaranteeDays => $composableBuilder(
      column: $table.guaranteeDays, builder: (column) => column);

  GeneratedColumn<String> get catalogVisibility => $composableBuilder(
      column: $table.catalogVisibility, builder: (column) => column);

  GeneratedColumn<bool> get isActive =>
      $composableBuilder(column: $table.isActive, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);

  GeneratedColumn<DateTime> get updatedAt =>
      $composableBuilder(column: $table.updatedAt, builder: (column) => column);
}

class $$BusinessesTableTableManager extends RootTableManager<
    _$AppDatabase,
    $BusinessesTable,
    BusinessesData,
    $$BusinessesTableFilterComposer,
    $$BusinessesTableOrderingComposer,
    $$BusinessesTableAnnotationComposer,
    $$BusinessesTableCreateCompanionBuilder,
    $$BusinessesTableUpdateCompanionBuilder,
    (
      BusinessesData,
      BaseReferences<_$AppDatabase, $BusinessesTable, BusinessesData>
    ),
    BusinessesData,
    PrefetchHooks Function()> {
  $$BusinessesTableTableManager(_$AppDatabase db, $BusinessesTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$BusinessesTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$BusinessesTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$BusinessesTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> name = const Value.absent(),
            Value<String> slug = const Value.absent(),
            Value<String?> description = const Value.absent(),
            Value<String?> logoUrl = const Value.absent(),
            Value<String?> coverUrl = const Value.absent(),
            Value<String?> address = const Value.absent(),
            Value<double?> latitude = const Value.absent(),
            Value<double?> longitude = const Value.absent(),
            Value<String?> phone = const Value.absent(),
            Value<String?> email = const Value.absent(),
            Value<String?> website = const Value.absent(),
            Value<String> timezone = const Value.absent(),
            Value<String> currencyList = const Value.absent(),
            Value<int> defaultTtlMinutes = const Value.absent(),
            Value<int> guaranteeDays = const Value.absent(),
            Value<String> catalogVisibility = const Value.absent(),
            Value<bool> isActive = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              BusinessesCompanion(
            id: id,
            name: name,
            slug: slug,
            description: description,
            logoUrl: logoUrl,
            coverUrl: coverUrl,
            address: address,
            latitude: latitude,
            longitude: longitude,
            phone: phone,
            email: email,
            website: website,
            timezone: timezone,
            currencyList: currencyList,
            defaultTtlMinutes: defaultTtlMinutes,
            guaranteeDays: guaranteeDays,
            catalogVisibility: catalogVisibility,
            isActive: isActive,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String name,
            required String slug,
            Value<String?> description = const Value.absent(),
            Value<String?> logoUrl = const Value.absent(),
            Value<String?> coverUrl = const Value.absent(),
            Value<String?> address = const Value.absent(),
            Value<double?> latitude = const Value.absent(),
            Value<double?> longitude = const Value.absent(),
            Value<String?> phone = const Value.absent(),
            Value<String?> email = const Value.absent(),
            Value<String?> website = const Value.absent(),
            Value<String> timezone = const Value.absent(),
            required String currencyList,
            Value<int> defaultTtlMinutes = const Value.absent(),
            Value<int> guaranteeDays = const Value.absent(),
            Value<String> catalogVisibility = const Value.absent(),
            Value<bool> isActive = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              BusinessesCompanion.insert(
            id: id,
            name: name,
            slug: slug,
            description: description,
            logoUrl: logoUrl,
            coverUrl: coverUrl,
            address: address,
            latitude: latitude,
            longitude: longitude,
            phone: phone,
            email: email,
            website: website,
            timezone: timezone,
            currencyList: currencyList,
            defaultTtlMinutes: defaultTtlMinutes,
            guaranteeDays: guaranteeDays,
            catalogVisibility: catalogVisibility,
            isActive: isActive,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$BusinessesTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $BusinessesTable,
    BusinessesData,
    $$BusinessesTableFilterComposer,
    $$BusinessesTableOrderingComposer,
    $$BusinessesTableAnnotationComposer,
    $$BusinessesTableCreateCompanionBuilder,
    $$BusinessesTableUpdateCompanionBuilder,
    (
      BusinessesData,
      BaseReferences<_$AppDatabase, $BusinessesTable, BusinessesData>
    ),
    BusinessesData,
    PrefetchHooks Function()>;
typedef $$BusinessMembersTableCreateCompanionBuilder = BusinessMembersCompanion
    Function({
  required String id,
  required String businessId,
  required String userId,
  required String role,
  Value<String> status,
  Value<String?> invitedBy,
  Value<DateTime> joinedAt,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});
typedef $$BusinessMembersTableUpdateCompanionBuilder = BusinessMembersCompanion
    Function({
  Value<String> id,
  Value<String> businessId,
  Value<String> userId,
  Value<String> role,
  Value<String> status,
  Value<String?> invitedBy,
  Value<DateTime> joinedAt,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});

class $$BusinessMembersTableFilterComposer
    extends Composer<_$AppDatabase, $BusinessMembersTable> {
  $$BusinessMembersTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get userId => $composableBuilder(
      column: $table.userId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get role => $composableBuilder(
      column: $table.role, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get status => $composableBuilder(
      column: $table.status, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get invitedBy => $composableBuilder(
      column: $table.invitedBy, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get joinedAt => $composableBuilder(
      column: $table.joinedAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnFilters(column));
}

class $$BusinessMembersTableOrderingComposer
    extends Composer<_$AppDatabase, $BusinessMembersTable> {
  $$BusinessMembersTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get userId => $composableBuilder(
      column: $table.userId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get role => $composableBuilder(
      column: $table.role, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get status => $composableBuilder(
      column: $table.status, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get invitedBy => $composableBuilder(
      column: $table.invitedBy, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get joinedAt => $composableBuilder(
      column: $table.joinedAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnOrderings(column));
}

class $$BusinessMembersTableAnnotationComposer
    extends Composer<_$AppDatabase, $BusinessMembersTable> {
  $$BusinessMembersTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => column);

  GeneratedColumn<String> get userId =>
      $composableBuilder(column: $table.userId, builder: (column) => column);

  GeneratedColumn<String> get role =>
      $composableBuilder(column: $table.role, builder: (column) => column);

  GeneratedColumn<String> get status =>
      $composableBuilder(column: $table.status, builder: (column) => column);

  GeneratedColumn<String> get invitedBy =>
      $composableBuilder(column: $table.invitedBy, builder: (column) => column);

  GeneratedColumn<DateTime> get joinedAt =>
      $composableBuilder(column: $table.joinedAt, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);

  GeneratedColumn<DateTime> get updatedAt =>
      $composableBuilder(column: $table.updatedAt, builder: (column) => column);
}

class $$BusinessMembersTableTableManager extends RootTableManager<
    _$AppDatabase,
    $BusinessMembersTable,
    BusinessMember,
    $$BusinessMembersTableFilterComposer,
    $$BusinessMembersTableOrderingComposer,
    $$BusinessMembersTableAnnotationComposer,
    $$BusinessMembersTableCreateCompanionBuilder,
    $$BusinessMembersTableUpdateCompanionBuilder,
    (
      BusinessMember,
      BaseReferences<_$AppDatabase, $BusinessMembersTable, BusinessMember>
    ),
    BusinessMember,
    PrefetchHooks Function()> {
  $$BusinessMembersTableTableManager(
      _$AppDatabase db, $BusinessMembersTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$BusinessMembersTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$BusinessMembersTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$BusinessMembersTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> businessId = const Value.absent(),
            Value<String> userId = const Value.absent(),
            Value<String> role = const Value.absent(),
            Value<String> status = const Value.absent(),
            Value<String?> invitedBy = const Value.absent(),
            Value<DateTime> joinedAt = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              BusinessMembersCompanion(
            id: id,
            businessId: businessId,
            userId: userId,
            role: role,
            status: status,
            invitedBy: invitedBy,
            joinedAt: joinedAt,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String businessId,
            required String userId,
            required String role,
            Value<String> status = const Value.absent(),
            Value<String?> invitedBy = const Value.absent(),
            Value<DateTime> joinedAt = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              BusinessMembersCompanion.insert(
            id: id,
            businessId: businessId,
            userId: userId,
            role: role,
            status: status,
            invitedBy: invitedBy,
            joinedAt: joinedAt,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$BusinessMembersTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $BusinessMembersTable,
    BusinessMember,
    $$BusinessMembersTableFilterComposer,
    $$BusinessMembersTableOrderingComposer,
    $$BusinessMembersTableAnnotationComposer,
    $$BusinessMembersTableCreateCompanionBuilder,
    $$BusinessMembersTableUpdateCompanionBuilder,
    (
      BusinessMember,
      BaseReferences<_$AppDatabase, $BusinessMembersTable, BusinessMember>
    ),
    BusinessMember,
    PrefetchHooks Function()>;
typedef $$ItemsTableCreateCompanionBuilder = ItemsCompanion Function({
  required String id,
  required String businessId,
  required String type,
  required String name,
  Value<String?> description,
  required int basePrice,
  required String currency,
  Value<int> stockQuantity,
  Value<int> reservedQuantity,
  Value<int?> ttlMinutes,
  Value<String> visibility,
  Value<bool> requiresApproval,
  Value<bool> isActive,
  Value<int> sortOrder,
  required String details,
  Value<String> marketingImages,
  Value<String?> marketingPdfUrl,
  Value<String?> marketingCopy,
  required String referralCode,
  Value<int> rowid,
});
typedef $$ItemsTableUpdateCompanionBuilder = ItemsCompanion Function({
  Value<String> id,
  Value<String> businessId,
  Value<String> type,
  Value<String> name,
  Value<String?> description,
  Value<int> basePrice,
  Value<String> currency,
  Value<int> stockQuantity,
  Value<int> reservedQuantity,
  Value<int?> ttlMinutes,
  Value<String> visibility,
  Value<bool> requiresApproval,
  Value<bool> isActive,
  Value<int> sortOrder,
  Value<String> details,
  Value<String> marketingImages,
  Value<String?> marketingPdfUrl,
  Value<String?> marketingCopy,
  Value<String> referralCode,
  Value<int> rowid,
});

class $$ItemsTableFilterComposer extends Composer<_$AppDatabase, $ItemsTable> {
  $$ItemsTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get type => $composableBuilder(
      column: $table.type, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get name => $composableBuilder(
      column: $table.name, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get description => $composableBuilder(
      column: $table.description, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get basePrice => $composableBuilder(
      column: $table.basePrice, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get currency => $composableBuilder(
      column: $table.currency, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get stockQuantity => $composableBuilder(
      column: $table.stockQuantity, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get reservedQuantity => $composableBuilder(
      column: $table.reservedQuantity,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get ttlMinutes => $composableBuilder(
      column: $table.ttlMinutes, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get visibility => $composableBuilder(
      column: $table.visibility, builder: (column) => ColumnFilters(column));

  ColumnFilters<bool> get requiresApproval => $composableBuilder(
      column: $table.requiresApproval,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<bool> get isActive => $composableBuilder(
      column: $table.isActive, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get sortOrder => $composableBuilder(
      column: $table.sortOrder, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get details => $composableBuilder(
      column: $table.details, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get marketingImages => $composableBuilder(
      column: $table.marketingImages,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get marketingPdfUrl => $composableBuilder(
      column: $table.marketingPdfUrl,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get marketingCopy => $composableBuilder(
      column: $table.marketingCopy, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get referralCode => $composableBuilder(
      column: $table.referralCode, builder: (column) => ColumnFilters(column));
}

class $$ItemsTableOrderingComposer
    extends Composer<_$AppDatabase, $ItemsTable> {
  $$ItemsTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get type => $composableBuilder(
      column: $table.type, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get name => $composableBuilder(
      column: $table.name, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get description => $composableBuilder(
      column: $table.description, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get basePrice => $composableBuilder(
      column: $table.basePrice, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get currency => $composableBuilder(
      column: $table.currency, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get stockQuantity => $composableBuilder(
      column: $table.stockQuantity,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get reservedQuantity => $composableBuilder(
      column: $table.reservedQuantity,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get ttlMinutes => $composableBuilder(
      column: $table.ttlMinutes, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get visibility => $composableBuilder(
      column: $table.visibility, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<bool> get requiresApproval => $composableBuilder(
      column: $table.requiresApproval,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<bool> get isActive => $composableBuilder(
      column: $table.isActive, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get sortOrder => $composableBuilder(
      column: $table.sortOrder, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get details => $composableBuilder(
      column: $table.details, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get marketingImages => $composableBuilder(
      column: $table.marketingImages,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get marketingPdfUrl => $composableBuilder(
      column: $table.marketingPdfUrl,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get marketingCopy => $composableBuilder(
      column: $table.marketingCopy,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get referralCode => $composableBuilder(
      column: $table.referralCode,
      builder: (column) => ColumnOrderings(column));
}

class $$ItemsTableAnnotationComposer
    extends Composer<_$AppDatabase, $ItemsTable> {
  $$ItemsTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => column);

  GeneratedColumn<String> get type =>
      $composableBuilder(column: $table.type, builder: (column) => column);

  GeneratedColumn<String> get name =>
      $composableBuilder(column: $table.name, builder: (column) => column);

  GeneratedColumn<String> get description => $composableBuilder(
      column: $table.description, builder: (column) => column);

  GeneratedColumn<int> get basePrice =>
      $composableBuilder(column: $table.basePrice, builder: (column) => column);

  GeneratedColumn<String> get currency =>
      $composableBuilder(column: $table.currency, builder: (column) => column);

  GeneratedColumn<int> get stockQuantity => $composableBuilder(
      column: $table.stockQuantity, builder: (column) => column);

  GeneratedColumn<int> get reservedQuantity => $composableBuilder(
      column: $table.reservedQuantity, builder: (column) => column);

  GeneratedColumn<int> get ttlMinutes => $composableBuilder(
      column: $table.ttlMinutes, builder: (column) => column);

  GeneratedColumn<String> get visibility => $composableBuilder(
      column: $table.visibility, builder: (column) => column);

  GeneratedColumn<bool> get requiresApproval => $composableBuilder(
      column: $table.requiresApproval, builder: (column) => column);

  GeneratedColumn<bool> get isActive =>
      $composableBuilder(column: $table.isActive, builder: (column) => column);

  GeneratedColumn<int> get sortOrder =>
      $composableBuilder(column: $table.sortOrder, builder: (column) => column);

  GeneratedColumn<String> get details =>
      $composableBuilder(column: $table.details, builder: (column) => column);

  GeneratedColumn<String> get marketingImages => $composableBuilder(
      column: $table.marketingImages, builder: (column) => column);

  GeneratedColumn<String> get marketingPdfUrl => $composableBuilder(
      column: $table.marketingPdfUrl, builder: (column) => column);

  GeneratedColumn<String> get marketingCopy => $composableBuilder(
      column: $table.marketingCopy, builder: (column) => column);

  GeneratedColumn<String> get referralCode => $composableBuilder(
      column: $table.referralCode, builder: (column) => column);
}

class $$ItemsTableTableManager extends RootTableManager<
    _$AppDatabase,
    $ItemsTable,
    Item,
    $$ItemsTableFilterComposer,
    $$ItemsTableOrderingComposer,
    $$ItemsTableAnnotationComposer,
    $$ItemsTableCreateCompanionBuilder,
    $$ItemsTableUpdateCompanionBuilder,
    (Item, BaseReferences<_$AppDatabase, $ItemsTable, Item>),
    Item,
    PrefetchHooks Function()> {
  $$ItemsTableTableManager(_$AppDatabase db, $ItemsTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$ItemsTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$ItemsTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$ItemsTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> businessId = const Value.absent(),
            Value<String> type = const Value.absent(),
            Value<String> name = const Value.absent(),
            Value<String?> description = const Value.absent(),
            Value<int> basePrice = const Value.absent(),
            Value<String> currency = const Value.absent(),
            Value<int> stockQuantity = const Value.absent(),
            Value<int> reservedQuantity = const Value.absent(),
            Value<int?> ttlMinutes = const Value.absent(),
            Value<String> visibility = const Value.absent(),
            Value<bool> requiresApproval = const Value.absent(),
            Value<bool> isActive = const Value.absent(),
            Value<int> sortOrder = const Value.absent(),
            Value<String> details = const Value.absent(),
            Value<String> marketingImages = const Value.absent(),
            Value<String?> marketingPdfUrl = const Value.absent(),
            Value<String?> marketingCopy = const Value.absent(),
            Value<String> referralCode = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              ItemsCompanion(
            id: id,
            businessId: businessId,
            type: type,
            name: name,
            description: description,
            basePrice: basePrice,
            currency: currency,
            stockQuantity: stockQuantity,
            reservedQuantity: reservedQuantity,
            ttlMinutes: ttlMinutes,
            visibility: visibility,
            requiresApproval: requiresApproval,
            isActive: isActive,
            sortOrder: sortOrder,
            details: details,
            marketingImages: marketingImages,
            marketingPdfUrl: marketingPdfUrl,
            marketingCopy: marketingCopy,
            referralCode: referralCode,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String businessId,
            required String type,
            required String name,
            Value<String?> description = const Value.absent(),
            required int basePrice,
            required String currency,
            Value<int> stockQuantity = const Value.absent(),
            Value<int> reservedQuantity = const Value.absent(),
            Value<int?> ttlMinutes = const Value.absent(),
            Value<String> visibility = const Value.absent(),
            Value<bool> requiresApproval = const Value.absent(),
            Value<bool> isActive = const Value.absent(),
            Value<int> sortOrder = const Value.absent(),
            required String details,
            Value<String> marketingImages = const Value.absent(),
            Value<String?> marketingPdfUrl = const Value.absent(),
            Value<String?> marketingCopy = const Value.absent(),
            required String referralCode,
            Value<int> rowid = const Value.absent(),
          }) =>
              ItemsCompanion.insert(
            id: id,
            businessId: businessId,
            type: type,
            name: name,
            description: description,
            basePrice: basePrice,
            currency: currency,
            stockQuantity: stockQuantity,
            reservedQuantity: reservedQuantity,
            ttlMinutes: ttlMinutes,
            visibility: visibility,
            requiresApproval: requiresApproval,
            isActive: isActive,
            sortOrder: sortOrder,
            details: details,
            marketingImages: marketingImages,
            marketingPdfUrl: marketingPdfUrl,
            marketingCopy: marketingCopy,
            referralCode: referralCode,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$ItemsTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $ItemsTable,
    Item,
    $$ItemsTableFilterComposer,
    $$ItemsTableOrderingComposer,
    $$ItemsTableAnnotationComposer,
    $$ItemsTableCreateCompanionBuilder,
    $$ItemsTableUpdateCompanionBuilder,
    (Item, BaseReferences<_$AppDatabase, $ItemsTable, Item>),
    Item,
    PrefetchHooks Function()>;
typedef $$OrdersTableCreateCompanionBuilder = OrdersCompanion Function({
  required String id,
  required String businessId,
  Value<String?> customerId,
  required String customerPhone,
  Value<String?> customerName,
  Value<String?> agentId,
  Value<String?> courierId,
  Value<String?> cashierId,
  required int basePrice,
  required int finalPrice,
  required int commissionAmount,
  Value<int> deliveryFee,
  required String currency,
  Value<String> status,
  Value<String> deliveryType,
  Value<String?> paymentMethod,
  required String qrToken,
  required String magicLinkToken,
  required DateTime magicLinkExpires,
  Value<DateTime> reservedAt,
  required DateTime expiresAt,
  Value<DateTime?> paidAt,
  Value<DateTime?> completedAt,
  Value<DateTime?> cancelledAt,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<String?> deliveryAddress,
  Value<double?> deliveryLat,
  Value<double?> deliveryLng,
  Value<String?> deliveryNotes,
  Value<int> rowid,
});
typedef $$OrdersTableUpdateCompanionBuilder = OrdersCompanion Function({
  Value<String> id,
  Value<String> businessId,
  Value<String?> customerId,
  Value<String> customerPhone,
  Value<String?> customerName,
  Value<String?> agentId,
  Value<String?> courierId,
  Value<String?> cashierId,
  Value<int> basePrice,
  Value<int> finalPrice,
  Value<int> commissionAmount,
  Value<int> deliveryFee,
  Value<String> currency,
  Value<String> status,
  Value<String> deliveryType,
  Value<String?> paymentMethod,
  Value<String> qrToken,
  Value<String> magicLinkToken,
  Value<DateTime> magicLinkExpires,
  Value<DateTime> reservedAt,
  Value<DateTime> expiresAt,
  Value<DateTime?> paidAt,
  Value<DateTime?> completedAt,
  Value<DateTime?> cancelledAt,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<String?> deliveryAddress,
  Value<double?> deliveryLat,
  Value<double?> deliveryLng,
  Value<String?> deliveryNotes,
  Value<int> rowid,
});

class $$OrdersTableFilterComposer
    extends Composer<_$AppDatabase, $OrdersTable> {
  $$OrdersTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get customerId => $composableBuilder(
      column: $table.customerId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get customerPhone => $composableBuilder(
      column: $table.customerPhone, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get customerName => $composableBuilder(
      column: $table.customerName, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get agentId => $composableBuilder(
      column: $table.agentId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get courierId => $composableBuilder(
      column: $table.courierId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get cashierId => $composableBuilder(
      column: $table.cashierId, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get basePrice => $composableBuilder(
      column: $table.basePrice, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get finalPrice => $composableBuilder(
      column: $table.finalPrice, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get commissionAmount => $composableBuilder(
      column: $table.commissionAmount,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get deliveryFee => $composableBuilder(
      column: $table.deliveryFee, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get currency => $composableBuilder(
      column: $table.currency, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get status => $composableBuilder(
      column: $table.status, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get deliveryType => $composableBuilder(
      column: $table.deliveryType, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get paymentMethod => $composableBuilder(
      column: $table.paymentMethod, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get qrToken => $composableBuilder(
      column: $table.qrToken, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get magicLinkToken => $composableBuilder(
      column: $table.magicLinkToken,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get magicLinkExpires => $composableBuilder(
      column: $table.magicLinkExpires,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get reservedAt => $composableBuilder(
      column: $table.reservedAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get expiresAt => $composableBuilder(
      column: $table.expiresAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get paidAt => $composableBuilder(
      column: $table.paidAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get completedAt => $composableBuilder(
      column: $table.completedAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get cancelledAt => $composableBuilder(
      column: $table.cancelledAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get deliveryAddress => $composableBuilder(
      column: $table.deliveryAddress,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<double> get deliveryLat => $composableBuilder(
      column: $table.deliveryLat, builder: (column) => ColumnFilters(column));

  ColumnFilters<double> get deliveryLng => $composableBuilder(
      column: $table.deliveryLng, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get deliveryNotes => $composableBuilder(
      column: $table.deliveryNotes, builder: (column) => ColumnFilters(column));
}

class $$OrdersTableOrderingComposer
    extends Composer<_$AppDatabase, $OrdersTable> {
  $$OrdersTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get customerId => $composableBuilder(
      column: $table.customerId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get customerPhone => $composableBuilder(
      column: $table.customerPhone,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get customerName => $composableBuilder(
      column: $table.customerName,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get agentId => $composableBuilder(
      column: $table.agentId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get courierId => $composableBuilder(
      column: $table.courierId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get cashierId => $composableBuilder(
      column: $table.cashierId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get basePrice => $composableBuilder(
      column: $table.basePrice, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get finalPrice => $composableBuilder(
      column: $table.finalPrice, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get commissionAmount => $composableBuilder(
      column: $table.commissionAmount,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get deliveryFee => $composableBuilder(
      column: $table.deliveryFee, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get currency => $composableBuilder(
      column: $table.currency, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get status => $composableBuilder(
      column: $table.status, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get deliveryType => $composableBuilder(
      column: $table.deliveryType,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get paymentMethod => $composableBuilder(
      column: $table.paymentMethod,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get qrToken => $composableBuilder(
      column: $table.qrToken, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get magicLinkToken => $composableBuilder(
      column: $table.magicLinkToken,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get magicLinkExpires => $composableBuilder(
      column: $table.magicLinkExpires,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get reservedAt => $composableBuilder(
      column: $table.reservedAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get expiresAt => $composableBuilder(
      column: $table.expiresAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get paidAt => $composableBuilder(
      column: $table.paidAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get completedAt => $composableBuilder(
      column: $table.completedAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get cancelledAt => $composableBuilder(
      column: $table.cancelledAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get deliveryAddress => $composableBuilder(
      column: $table.deliveryAddress,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<double> get deliveryLat => $composableBuilder(
      column: $table.deliveryLat, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<double> get deliveryLng => $composableBuilder(
      column: $table.deliveryLng, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get deliveryNotes => $composableBuilder(
      column: $table.deliveryNotes,
      builder: (column) => ColumnOrderings(column));
}

class $$OrdersTableAnnotationComposer
    extends Composer<_$AppDatabase, $OrdersTable> {
  $$OrdersTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => column);

  GeneratedColumn<String> get customerId => $composableBuilder(
      column: $table.customerId, builder: (column) => column);

  GeneratedColumn<String> get customerPhone => $composableBuilder(
      column: $table.customerPhone, builder: (column) => column);

  GeneratedColumn<String> get customerName => $composableBuilder(
      column: $table.customerName, builder: (column) => column);

  GeneratedColumn<String> get agentId =>
      $composableBuilder(column: $table.agentId, builder: (column) => column);

  GeneratedColumn<String> get courierId =>
      $composableBuilder(column: $table.courierId, builder: (column) => column);

  GeneratedColumn<String> get cashierId =>
      $composableBuilder(column: $table.cashierId, builder: (column) => column);

  GeneratedColumn<int> get basePrice =>
      $composableBuilder(column: $table.basePrice, builder: (column) => column);

  GeneratedColumn<int> get finalPrice => $composableBuilder(
      column: $table.finalPrice, builder: (column) => column);

  GeneratedColumn<int> get commissionAmount => $composableBuilder(
      column: $table.commissionAmount, builder: (column) => column);

  GeneratedColumn<int> get deliveryFee => $composableBuilder(
      column: $table.deliveryFee, builder: (column) => column);

  GeneratedColumn<String> get currency =>
      $composableBuilder(column: $table.currency, builder: (column) => column);

  GeneratedColumn<String> get status =>
      $composableBuilder(column: $table.status, builder: (column) => column);

  GeneratedColumn<String> get deliveryType => $composableBuilder(
      column: $table.deliveryType, builder: (column) => column);

  GeneratedColumn<String> get paymentMethod => $composableBuilder(
      column: $table.paymentMethod, builder: (column) => column);

  GeneratedColumn<String> get qrToken =>
      $composableBuilder(column: $table.qrToken, builder: (column) => column);

  GeneratedColumn<String> get magicLinkToken => $composableBuilder(
      column: $table.magicLinkToken, builder: (column) => column);

  GeneratedColumn<DateTime> get magicLinkExpires => $composableBuilder(
      column: $table.magicLinkExpires, builder: (column) => column);

  GeneratedColumn<DateTime> get reservedAt => $composableBuilder(
      column: $table.reservedAt, builder: (column) => column);

  GeneratedColumn<DateTime> get expiresAt =>
      $composableBuilder(column: $table.expiresAt, builder: (column) => column);

  GeneratedColumn<DateTime> get paidAt =>
      $composableBuilder(column: $table.paidAt, builder: (column) => column);

  GeneratedColumn<DateTime> get completedAt => $composableBuilder(
      column: $table.completedAt, builder: (column) => column);

  GeneratedColumn<DateTime> get cancelledAt => $composableBuilder(
      column: $table.cancelledAt, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);

  GeneratedColumn<DateTime> get updatedAt =>
      $composableBuilder(column: $table.updatedAt, builder: (column) => column);

  GeneratedColumn<String> get deliveryAddress => $composableBuilder(
      column: $table.deliveryAddress, builder: (column) => column);

  GeneratedColumn<double> get deliveryLat => $composableBuilder(
      column: $table.deliveryLat, builder: (column) => column);

  GeneratedColumn<double> get deliveryLng => $composableBuilder(
      column: $table.deliveryLng, builder: (column) => column);

  GeneratedColumn<String> get deliveryNotes => $composableBuilder(
      column: $table.deliveryNotes, builder: (column) => column);
}

class $$OrdersTableTableManager extends RootTableManager<
    _$AppDatabase,
    $OrdersTable,
    Order,
    $$OrdersTableFilterComposer,
    $$OrdersTableOrderingComposer,
    $$OrdersTableAnnotationComposer,
    $$OrdersTableCreateCompanionBuilder,
    $$OrdersTableUpdateCompanionBuilder,
    (Order, BaseReferences<_$AppDatabase, $OrdersTable, Order>),
    Order,
    PrefetchHooks Function()> {
  $$OrdersTableTableManager(_$AppDatabase db, $OrdersTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$OrdersTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$OrdersTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$OrdersTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> businessId = const Value.absent(),
            Value<String?> customerId = const Value.absent(),
            Value<String> customerPhone = const Value.absent(),
            Value<String?> customerName = const Value.absent(),
            Value<String?> agentId = const Value.absent(),
            Value<String?> courierId = const Value.absent(),
            Value<String?> cashierId = const Value.absent(),
            Value<int> basePrice = const Value.absent(),
            Value<int> finalPrice = const Value.absent(),
            Value<int> commissionAmount = const Value.absent(),
            Value<int> deliveryFee = const Value.absent(),
            Value<String> currency = const Value.absent(),
            Value<String> status = const Value.absent(),
            Value<String> deliveryType = const Value.absent(),
            Value<String?> paymentMethod = const Value.absent(),
            Value<String> qrToken = const Value.absent(),
            Value<String> magicLinkToken = const Value.absent(),
            Value<DateTime> magicLinkExpires = const Value.absent(),
            Value<DateTime> reservedAt = const Value.absent(),
            Value<DateTime> expiresAt = const Value.absent(),
            Value<DateTime?> paidAt = const Value.absent(),
            Value<DateTime?> completedAt = const Value.absent(),
            Value<DateTime?> cancelledAt = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<String?> deliveryAddress = const Value.absent(),
            Value<double?> deliveryLat = const Value.absent(),
            Value<double?> deliveryLng = const Value.absent(),
            Value<String?> deliveryNotes = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              OrdersCompanion(
            id: id,
            businessId: businessId,
            customerId: customerId,
            customerPhone: customerPhone,
            customerName: customerName,
            agentId: agentId,
            courierId: courierId,
            cashierId: cashierId,
            basePrice: basePrice,
            finalPrice: finalPrice,
            commissionAmount: commissionAmount,
            deliveryFee: deliveryFee,
            currency: currency,
            status: status,
            deliveryType: deliveryType,
            paymentMethod: paymentMethod,
            qrToken: qrToken,
            magicLinkToken: magicLinkToken,
            magicLinkExpires: magicLinkExpires,
            reservedAt: reservedAt,
            expiresAt: expiresAt,
            paidAt: paidAt,
            completedAt: completedAt,
            cancelledAt: cancelledAt,
            createdAt: createdAt,
            updatedAt: updatedAt,
            deliveryAddress: deliveryAddress,
            deliveryLat: deliveryLat,
            deliveryLng: deliveryLng,
            deliveryNotes: deliveryNotes,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String businessId,
            Value<String?> customerId = const Value.absent(),
            required String customerPhone,
            Value<String?> customerName = const Value.absent(),
            Value<String?> agentId = const Value.absent(),
            Value<String?> courierId = const Value.absent(),
            Value<String?> cashierId = const Value.absent(),
            required int basePrice,
            required int finalPrice,
            required int commissionAmount,
            Value<int> deliveryFee = const Value.absent(),
            required String currency,
            Value<String> status = const Value.absent(),
            Value<String> deliveryType = const Value.absent(),
            Value<String?> paymentMethod = const Value.absent(),
            required String qrToken,
            required String magicLinkToken,
            required DateTime magicLinkExpires,
            Value<DateTime> reservedAt = const Value.absent(),
            required DateTime expiresAt,
            Value<DateTime?> paidAt = const Value.absent(),
            Value<DateTime?> completedAt = const Value.absent(),
            Value<DateTime?> cancelledAt = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<String?> deliveryAddress = const Value.absent(),
            Value<double?> deliveryLat = const Value.absent(),
            Value<double?> deliveryLng = const Value.absent(),
            Value<String?> deliveryNotes = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              OrdersCompanion.insert(
            id: id,
            businessId: businessId,
            customerId: customerId,
            customerPhone: customerPhone,
            customerName: customerName,
            agentId: agentId,
            courierId: courierId,
            cashierId: cashierId,
            basePrice: basePrice,
            finalPrice: finalPrice,
            commissionAmount: commissionAmount,
            deliveryFee: deliveryFee,
            currency: currency,
            status: status,
            deliveryType: deliveryType,
            paymentMethod: paymentMethod,
            qrToken: qrToken,
            magicLinkToken: magicLinkToken,
            magicLinkExpires: magicLinkExpires,
            reservedAt: reservedAt,
            expiresAt: expiresAt,
            paidAt: paidAt,
            completedAt: completedAt,
            cancelledAt: cancelledAt,
            createdAt: createdAt,
            updatedAt: updatedAt,
            deliveryAddress: deliveryAddress,
            deliveryLat: deliveryLat,
            deliveryLng: deliveryLng,
            deliveryNotes: deliveryNotes,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$OrdersTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $OrdersTable,
    Order,
    $$OrdersTableFilterComposer,
    $$OrdersTableOrderingComposer,
    $$OrdersTableAnnotationComposer,
    $$OrdersTableCreateCompanionBuilder,
    $$OrdersTableUpdateCompanionBuilder,
    (Order, BaseReferences<_$AppDatabase, $OrdersTable, Order>),
    Order,
    PrefetchHooks Function()>;
typedef $$OrderItemsTableCreateCompanionBuilder = OrderItemsCompanion Function({
  required String id,
  required String orderId,
  required String itemId,
  Value<int> quantity,
  required int unitPrice,
  required int totalPrice,
  required String currency,
  Value<String?> variantSku,
  Value<String?> variantName,
  Value<String?> passengerData,
  Value<DateTime> createdAt,
  Value<int> rowid,
});
typedef $$OrderItemsTableUpdateCompanionBuilder = OrderItemsCompanion Function({
  Value<String> id,
  Value<String> orderId,
  Value<String> itemId,
  Value<int> quantity,
  Value<int> unitPrice,
  Value<int> totalPrice,
  Value<String> currency,
  Value<String?> variantSku,
  Value<String?> variantName,
  Value<String?> passengerData,
  Value<DateTime> createdAt,
  Value<int> rowid,
});

class $$OrderItemsTableFilterComposer
    extends Composer<_$AppDatabase, $OrderItemsTable> {
  $$OrderItemsTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get orderId => $composableBuilder(
      column: $table.orderId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get itemId => $composableBuilder(
      column: $table.itemId, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get quantity => $composableBuilder(
      column: $table.quantity, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get unitPrice => $composableBuilder(
      column: $table.unitPrice, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get totalPrice => $composableBuilder(
      column: $table.totalPrice, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get currency => $composableBuilder(
      column: $table.currency, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get variantSku => $composableBuilder(
      column: $table.variantSku, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get variantName => $composableBuilder(
      column: $table.variantName, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get passengerData => $composableBuilder(
      column: $table.passengerData, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));
}

class $$OrderItemsTableOrderingComposer
    extends Composer<_$AppDatabase, $OrderItemsTable> {
  $$OrderItemsTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get orderId => $composableBuilder(
      column: $table.orderId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get itemId => $composableBuilder(
      column: $table.itemId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get quantity => $composableBuilder(
      column: $table.quantity, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get unitPrice => $composableBuilder(
      column: $table.unitPrice, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get totalPrice => $composableBuilder(
      column: $table.totalPrice, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get currency => $composableBuilder(
      column: $table.currency, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get variantSku => $composableBuilder(
      column: $table.variantSku, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get variantName => $composableBuilder(
      column: $table.variantName, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get passengerData => $composableBuilder(
      column: $table.passengerData,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));
}

class $$OrderItemsTableAnnotationComposer
    extends Composer<_$AppDatabase, $OrderItemsTable> {
  $$OrderItemsTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get orderId =>
      $composableBuilder(column: $table.orderId, builder: (column) => column);

  GeneratedColumn<String> get itemId =>
      $composableBuilder(column: $table.itemId, builder: (column) => column);

  GeneratedColumn<int> get quantity =>
      $composableBuilder(column: $table.quantity, builder: (column) => column);

  GeneratedColumn<int> get unitPrice =>
      $composableBuilder(column: $table.unitPrice, builder: (column) => column);

  GeneratedColumn<int> get totalPrice => $composableBuilder(
      column: $table.totalPrice, builder: (column) => column);

  GeneratedColumn<String> get currency =>
      $composableBuilder(column: $table.currency, builder: (column) => column);

  GeneratedColumn<String> get variantSku => $composableBuilder(
      column: $table.variantSku, builder: (column) => column);

  GeneratedColumn<String> get variantName => $composableBuilder(
      column: $table.variantName, builder: (column) => column);

  GeneratedColumn<String> get passengerData => $composableBuilder(
      column: $table.passengerData, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);
}

class $$OrderItemsTableTableManager extends RootTableManager<
    _$AppDatabase,
    $OrderItemsTable,
    OrderItem,
    $$OrderItemsTableFilterComposer,
    $$OrderItemsTableOrderingComposer,
    $$OrderItemsTableAnnotationComposer,
    $$OrderItemsTableCreateCompanionBuilder,
    $$OrderItemsTableUpdateCompanionBuilder,
    (OrderItem, BaseReferences<_$AppDatabase, $OrderItemsTable, OrderItem>),
    OrderItem,
    PrefetchHooks Function()> {
  $$OrderItemsTableTableManager(_$AppDatabase db, $OrderItemsTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$OrderItemsTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$OrderItemsTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$OrderItemsTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> orderId = const Value.absent(),
            Value<String> itemId = const Value.absent(),
            Value<int> quantity = const Value.absent(),
            Value<int> unitPrice = const Value.absent(),
            Value<int> totalPrice = const Value.absent(),
            Value<String> currency = const Value.absent(),
            Value<String?> variantSku = const Value.absent(),
            Value<String?> variantName = const Value.absent(),
            Value<String?> passengerData = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              OrderItemsCompanion(
            id: id,
            orderId: orderId,
            itemId: itemId,
            quantity: quantity,
            unitPrice: unitPrice,
            totalPrice: totalPrice,
            currency: currency,
            variantSku: variantSku,
            variantName: variantName,
            passengerData: passengerData,
            createdAt: createdAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String orderId,
            required String itemId,
            Value<int> quantity = const Value.absent(),
            required int unitPrice,
            required int totalPrice,
            required String currency,
            Value<String?> variantSku = const Value.absent(),
            Value<String?> variantName = const Value.absent(),
            Value<String?> passengerData = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              OrderItemsCompanion.insert(
            id: id,
            orderId: orderId,
            itemId: itemId,
            quantity: quantity,
            unitPrice: unitPrice,
            totalPrice: totalPrice,
            currency: currency,
            variantSku: variantSku,
            variantName: variantName,
            passengerData: passengerData,
            createdAt: createdAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$OrderItemsTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $OrderItemsTable,
    OrderItem,
    $$OrderItemsTableFilterComposer,
    $$OrderItemsTableOrderingComposer,
    $$OrderItemsTableAnnotationComposer,
    $$OrderItemsTableCreateCompanionBuilder,
    $$OrderItemsTableUpdateCompanionBuilder,
    (OrderItem, BaseReferences<_$AppDatabase, $OrderItemsTable, OrderItem>),
    OrderItem,
    PrefetchHooks Function()>;
typedef $$OrderEventsTableCreateCompanionBuilder = OrderEventsCompanion
    Function({
  required String id,
  required String orderId,
  required String businessId,
  Value<String?> fromStatus,
  required String toStatus,
  required String actorId,
  required String actorRole,
  Value<String?> note,
  Value<String?> metadata,
  required DateTime deviceTimestamp,
  Value<DateTime> createdAt,
  Value<int> rowid,
});
typedef $$OrderEventsTableUpdateCompanionBuilder = OrderEventsCompanion
    Function({
  Value<String> id,
  Value<String> orderId,
  Value<String> businessId,
  Value<String?> fromStatus,
  Value<String> toStatus,
  Value<String> actorId,
  Value<String> actorRole,
  Value<String?> note,
  Value<String?> metadata,
  Value<DateTime> deviceTimestamp,
  Value<DateTime> createdAt,
  Value<int> rowid,
});

class $$OrderEventsTableFilterComposer
    extends Composer<_$AppDatabase, $OrderEventsTable> {
  $$OrderEventsTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get orderId => $composableBuilder(
      column: $table.orderId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get fromStatus => $composableBuilder(
      column: $table.fromStatus, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get toStatus => $composableBuilder(
      column: $table.toStatus, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get actorId => $composableBuilder(
      column: $table.actorId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get actorRole => $composableBuilder(
      column: $table.actorRole, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get note => $composableBuilder(
      column: $table.note, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get metadata => $composableBuilder(
      column: $table.metadata, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get deviceTimestamp => $composableBuilder(
      column: $table.deviceTimestamp,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));
}

class $$OrderEventsTableOrderingComposer
    extends Composer<_$AppDatabase, $OrderEventsTable> {
  $$OrderEventsTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get orderId => $composableBuilder(
      column: $table.orderId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get fromStatus => $composableBuilder(
      column: $table.fromStatus, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get toStatus => $composableBuilder(
      column: $table.toStatus, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get actorId => $composableBuilder(
      column: $table.actorId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get actorRole => $composableBuilder(
      column: $table.actorRole, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get note => $composableBuilder(
      column: $table.note, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get metadata => $composableBuilder(
      column: $table.metadata, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get deviceTimestamp => $composableBuilder(
      column: $table.deviceTimestamp,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));
}

class $$OrderEventsTableAnnotationComposer
    extends Composer<_$AppDatabase, $OrderEventsTable> {
  $$OrderEventsTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get orderId =>
      $composableBuilder(column: $table.orderId, builder: (column) => column);

  GeneratedColumn<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => column);

  GeneratedColumn<String> get fromStatus => $composableBuilder(
      column: $table.fromStatus, builder: (column) => column);

  GeneratedColumn<String> get toStatus =>
      $composableBuilder(column: $table.toStatus, builder: (column) => column);

  GeneratedColumn<String> get actorId =>
      $composableBuilder(column: $table.actorId, builder: (column) => column);

  GeneratedColumn<String> get actorRole =>
      $composableBuilder(column: $table.actorRole, builder: (column) => column);

  GeneratedColumn<String> get note =>
      $composableBuilder(column: $table.note, builder: (column) => column);

  GeneratedColumn<String> get metadata =>
      $composableBuilder(column: $table.metadata, builder: (column) => column);

  GeneratedColumn<DateTime> get deviceTimestamp => $composableBuilder(
      column: $table.deviceTimestamp, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);
}

class $$OrderEventsTableTableManager extends RootTableManager<
    _$AppDatabase,
    $OrderEventsTable,
    OrderEvent,
    $$OrderEventsTableFilterComposer,
    $$OrderEventsTableOrderingComposer,
    $$OrderEventsTableAnnotationComposer,
    $$OrderEventsTableCreateCompanionBuilder,
    $$OrderEventsTableUpdateCompanionBuilder,
    (OrderEvent, BaseReferences<_$AppDatabase, $OrderEventsTable, OrderEvent>),
    OrderEvent,
    PrefetchHooks Function()> {
  $$OrderEventsTableTableManager(_$AppDatabase db, $OrderEventsTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$OrderEventsTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$OrderEventsTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$OrderEventsTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> orderId = const Value.absent(),
            Value<String> businessId = const Value.absent(),
            Value<String?> fromStatus = const Value.absent(),
            Value<String> toStatus = const Value.absent(),
            Value<String> actorId = const Value.absent(),
            Value<String> actorRole = const Value.absent(),
            Value<String?> note = const Value.absent(),
            Value<String?> metadata = const Value.absent(),
            Value<DateTime> deviceTimestamp = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              OrderEventsCompanion(
            id: id,
            orderId: orderId,
            businessId: businessId,
            fromStatus: fromStatus,
            toStatus: toStatus,
            actorId: actorId,
            actorRole: actorRole,
            note: note,
            metadata: metadata,
            deviceTimestamp: deviceTimestamp,
            createdAt: createdAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String orderId,
            required String businessId,
            Value<String?> fromStatus = const Value.absent(),
            required String toStatus,
            required String actorId,
            required String actorRole,
            Value<String?> note = const Value.absent(),
            Value<String?> metadata = const Value.absent(),
            required DateTime deviceTimestamp,
            Value<DateTime> createdAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              OrderEventsCompanion.insert(
            id: id,
            orderId: orderId,
            businessId: businessId,
            fromStatus: fromStatus,
            toStatus: toStatus,
            actorId: actorId,
            actorRole: actorRole,
            note: note,
            metadata: metadata,
            deviceTimestamp: deviceTimestamp,
            createdAt: createdAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$OrderEventsTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $OrderEventsTable,
    OrderEvent,
    $$OrderEventsTableFilterComposer,
    $$OrderEventsTableOrderingComposer,
    $$OrderEventsTableAnnotationComposer,
    $$OrderEventsTableCreateCompanionBuilder,
    $$OrderEventsTableUpdateCompanionBuilder,
    (OrderEvent, BaseReferences<_$AppDatabase, $OrderEventsTable, OrderEvent>),
    OrderEvent,
    PrefetchHooks Function()>;
typedef $$WalletsTableCreateCompanionBuilder = WalletsCompanion Function({
  required String id,
  required String businessId,
  required String userId,
  required String type,
  required String currency,
  Value<int> balance,
  Value<int> heldBalance,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});
typedef $$WalletsTableUpdateCompanionBuilder = WalletsCompanion Function({
  Value<String> id,
  Value<String> businessId,
  Value<String> userId,
  Value<String> type,
  Value<String> currency,
  Value<int> balance,
  Value<int> heldBalance,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});

class $$WalletsTableFilterComposer
    extends Composer<_$AppDatabase, $WalletsTable> {
  $$WalletsTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get userId => $composableBuilder(
      column: $table.userId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get type => $composableBuilder(
      column: $table.type, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get currency => $composableBuilder(
      column: $table.currency, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get balance => $composableBuilder(
      column: $table.balance, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get heldBalance => $composableBuilder(
      column: $table.heldBalance, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnFilters(column));
}

class $$WalletsTableOrderingComposer
    extends Composer<_$AppDatabase, $WalletsTable> {
  $$WalletsTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get userId => $composableBuilder(
      column: $table.userId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get type => $composableBuilder(
      column: $table.type, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get currency => $composableBuilder(
      column: $table.currency, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get balance => $composableBuilder(
      column: $table.balance, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get heldBalance => $composableBuilder(
      column: $table.heldBalance, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnOrderings(column));
}

class $$WalletsTableAnnotationComposer
    extends Composer<_$AppDatabase, $WalletsTable> {
  $$WalletsTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => column);

  GeneratedColumn<String> get userId =>
      $composableBuilder(column: $table.userId, builder: (column) => column);

  GeneratedColumn<String> get type =>
      $composableBuilder(column: $table.type, builder: (column) => column);

  GeneratedColumn<String> get currency =>
      $composableBuilder(column: $table.currency, builder: (column) => column);

  GeneratedColumn<int> get balance =>
      $composableBuilder(column: $table.balance, builder: (column) => column);

  GeneratedColumn<int> get heldBalance => $composableBuilder(
      column: $table.heldBalance, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);

  GeneratedColumn<DateTime> get updatedAt =>
      $composableBuilder(column: $table.updatedAt, builder: (column) => column);
}

class $$WalletsTableTableManager extends RootTableManager<
    _$AppDatabase,
    $WalletsTable,
    Wallet,
    $$WalletsTableFilterComposer,
    $$WalletsTableOrderingComposer,
    $$WalletsTableAnnotationComposer,
    $$WalletsTableCreateCompanionBuilder,
    $$WalletsTableUpdateCompanionBuilder,
    (Wallet, BaseReferences<_$AppDatabase, $WalletsTable, Wallet>),
    Wallet,
    PrefetchHooks Function()> {
  $$WalletsTableTableManager(_$AppDatabase db, $WalletsTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$WalletsTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$WalletsTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$WalletsTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> businessId = const Value.absent(),
            Value<String> userId = const Value.absent(),
            Value<String> type = const Value.absent(),
            Value<String> currency = const Value.absent(),
            Value<int> balance = const Value.absent(),
            Value<int> heldBalance = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              WalletsCompanion(
            id: id,
            businessId: businessId,
            userId: userId,
            type: type,
            currency: currency,
            balance: balance,
            heldBalance: heldBalance,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String businessId,
            required String userId,
            required String type,
            required String currency,
            Value<int> balance = const Value.absent(),
            Value<int> heldBalance = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              WalletsCompanion.insert(
            id: id,
            businessId: businessId,
            userId: userId,
            type: type,
            currency: currency,
            balance: balance,
            heldBalance: heldBalance,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$WalletsTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $WalletsTable,
    Wallet,
    $$WalletsTableFilterComposer,
    $$WalletsTableOrderingComposer,
    $$WalletsTableAnnotationComposer,
    $$WalletsTableCreateCompanionBuilder,
    $$WalletsTableUpdateCompanionBuilder,
    (Wallet, BaseReferences<_$AppDatabase, $WalletsTable, Wallet>),
    Wallet,
    PrefetchHooks Function()>;
typedef $$WalletTransactionsTableCreateCompanionBuilder
    = WalletTransactionsCompanion Function({
  required String id,
  required String walletId,
  required String businessId,
  required String userId,
  required String type,
  required String currency,
  required int amount,
  required int balanceAfter,
  required String reason,
  Value<String?> referenceId,
  Value<String?> referenceType,
  required String idempotencyKey,
  Value<DateTime> createdAt,
  Value<int> rowid,
});
typedef $$WalletTransactionsTableUpdateCompanionBuilder
    = WalletTransactionsCompanion Function({
  Value<String> id,
  Value<String> walletId,
  Value<String> businessId,
  Value<String> userId,
  Value<String> type,
  Value<String> currency,
  Value<int> amount,
  Value<int> balanceAfter,
  Value<String> reason,
  Value<String?> referenceId,
  Value<String?> referenceType,
  Value<String> idempotencyKey,
  Value<DateTime> createdAt,
  Value<int> rowid,
});

class $$WalletTransactionsTableFilterComposer
    extends Composer<_$AppDatabase, $WalletTransactionsTable> {
  $$WalletTransactionsTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get walletId => $composableBuilder(
      column: $table.walletId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get userId => $composableBuilder(
      column: $table.userId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get type => $composableBuilder(
      column: $table.type, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get currency => $composableBuilder(
      column: $table.currency, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get amount => $composableBuilder(
      column: $table.amount, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get balanceAfter => $composableBuilder(
      column: $table.balanceAfter, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get reason => $composableBuilder(
      column: $table.reason, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get referenceId => $composableBuilder(
      column: $table.referenceId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get referenceType => $composableBuilder(
      column: $table.referenceType, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get idempotencyKey => $composableBuilder(
      column: $table.idempotencyKey,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));
}

class $$WalletTransactionsTableOrderingComposer
    extends Composer<_$AppDatabase, $WalletTransactionsTable> {
  $$WalletTransactionsTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get walletId => $composableBuilder(
      column: $table.walletId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get userId => $composableBuilder(
      column: $table.userId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get type => $composableBuilder(
      column: $table.type, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get currency => $composableBuilder(
      column: $table.currency, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get amount => $composableBuilder(
      column: $table.amount, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get balanceAfter => $composableBuilder(
      column: $table.balanceAfter,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get reason => $composableBuilder(
      column: $table.reason, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get referenceId => $composableBuilder(
      column: $table.referenceId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get referenceType => $composableBuilder(
      column: $table.referenceType,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get idempotencyKey => $composableBuilder(
      column: $table.idempotencyKey,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));
}

class $$WalletTransactionsTableAnnotationComposer
    extends Composer<_$AppDatabase, $WalletTransactionsTable> {
  $$WalletTransactionsTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get walletId =>
      $composableBuilder(column: $table.walletId, builder: (column) => column);

  GeneratedColumn<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => column);

  GeneratedColumn<String> get userId =>
      $composableBuilder(column: $table.userId, builder: (column) => column);

  GeneratedColumn<String> get type =>
      $composableBuilder(column: $table.type, builder: (column) => column);

  GeneratedColumn<String> get currency =>
      $composableBuilder(column: $table.currency, builder: (column) => column);

  GeneratedColumn<int> get amount =>
      $composableBuilder(column: $table.amount, builder: (column) => column);

  GeneratedColumn<int> get balanceAfter => $composableBuilder(
      column: $table.balanceAfter, builder: (column) => column);

  GeneratedColumn<String> get reason =>
      $composableBuilder(column: $table.reason, builder: (column) => column);

  GeneratedColumn<String> get referenceId => $composableBuilder(
      column: $table.referenceId, builder: (column) => column);

  GeneratedColumn<String> get referenceType => $composableBuilder(
      column: $table.referenceType, builder: (column) => column);

  GeneratedColumn<String> get idempotencyKey => $composableBuilder(
      column: $table.idempotencyKey, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);
}

class $$WalletTransactionsTableTableManager extends RootTableManager<
    _$AppDatabase,
    $WalletTransactionsTable,
    WalletTransaction,
    $$WalletTransactionsTableFilterComposer,
    $$WalletTransactionsTableOrderingComposer,
    $$WalletTransactionsTableAnnotationComposer,
    $$WalletTransactionsTableCreateCompanionBuilder,
    $$WalletTransactionsTableUpdateCompanionBuilder,
    (
      WalletTransaction,
      BaseReferences<_$AppDatabase, $WalletTransactionsTable, WalletTransaction>
    ),
    WalletTransaction,
    PrefetchHooks Function()> {
  $$WalletTransactionsTableTableManager(
      _$AppDatabase db, $WalletTransactionsTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$WalletTransactionsTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$WalletTransactionsTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$WalletTransactionsTableAnnotationComposer(
                  $db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> walletId = const Value.absent(),
            Value<String> businessId = const Value.absent(),
            Value<String> userId = const Value.absent(),
            Value<String> type = const Value.absent(),
            Value<String> currency = const Value.absent(),
            Value<int> amount = const Value.absent(),
            Value<int> balanceAfter = const Value.absent(),
            Value<String> reason = const Value.absent(),
            Value<String?> referenceId = const Value.absent(),
            Value<String?> referenceType = const Value.absent(),
            Value<String> idempotencyKey = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              WalletTransactionsCompanion(
            id: id,
            walletId: walletId,
            businessId: businessId,
            userId: userId,
            type: type,
            currency: currency,
            amount: amount,
            balanceAfter: balanceAfter,
            reason: reason,
            referenceId: referenceId,
            referenceType: referenceType,
            idempotencyKey: idempotencyKey,
            createdAt: createdAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String walletId,
            required String businessId,
            required String userId,
            required String type,
            required String currency,
            required int amount,
            required int balanceAfter,
            required String reason,
            Value<String?> referenceId = const Value.absent(),
            Value<String?> referenceType = const Value.absent(),
            required String idempotencyKey,
            Value<DateTime> createdAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              WalletTransactionsCompanion.insert(
            id: id,
            walletId: walletId,
            businessId: businessId,
            userId: userId,
            type: type,
            currency: currency,
            amount: amount,
            balanceAfter: balanceAfter,
            reason: reason,
            referenceId: referenceId,
            referenceType: referenceType,
            idempotencyKey: idempotencyKey,
            createdAt: createdAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$WalletTransactionsTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $WalletTransactionsTable,
    WalletTransaction,
    $$WalletTransactionsTableFilterComposer,
    $$WalletTransactionsTableOrderingComposer,
    $$WalletTransactionsTableAnnotationComposer,
    $$WalletTransactionsTableCreateCompanionBuilder,
    $$WalletTransactionsTableUpdateCompanionBuilder,
    (
      WalletTransaction,
      BaseReferences<_$AppDatabase, $WalletTransactionsTable, WalletTransaction>
    ),
    WalletTransaction,
    PrefetchHooks Function()>;
typedef $$SettlementsTableCreateCompanionBuilder = SettlementsCompanion
    Function({
  required String id,
  required String businessId,
  required String requesterId,
  Value<String?> confirmerId,
  required String walletId,
  required int amount,
  required String currency,
  required String method,
  Value<String> status,
  Value<String?> evidenceUrl,
  Value<String?> confirmerNote,
  Value<DateTime> requestedAt,
  Value<DateTime?> markedPaidAt,
  Value<DateTime?> confirmedAt,
  Value<DateTime?> cancelledAt,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});
typedef $$SettlementsTableUpdateCompanionBuilder = SettlementsCompanion
    Function({
  Value<String> id,
  Value<String> businessId,
  Value<String> requesterId,
  Value<String?> confirmerId,
  Value<String> walletId,
  Value<int> amount,
  Value<String> currency,
  Value<String> method,
  Value<String> status,
  Value<String?> evidenceUrl,
  Value<String?> confirmerNote,
  Value<DateTime> requestedAt,
  Value<DateTime?> markedPaidAt,
  Value<DateTime?> confirmedAt,
  Value<DateTime?> cancelledAt,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});

class $$SettlementsTableFilterComposer
    extends Composer<_$AppDatabase, $SettlementsTable> {
  $$SettlementsTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get requesterId => $composableBuilder(
      column: $table.requesterId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get confirmerId => $composableBuilder(
      column: $table.confirmerId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get walletId => $composableBuilder(
      column: $table.walletId, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get amount => $composableBuilder(
      column: $table.amount, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get currency => $composableBuilder(
      column: $table.currency, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get method => $composableBuilder(
      column: $table.method, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get status => $composableBuilder(
      column: $table.status, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get evidenceUrl => $composableBuilder(
      column: $table.evidenceUrl, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get confirmerNote => $composableBuilder(
      column: $table.confirmerNote, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get requestedAt => $composableBuilder(
      column: $table.requestedAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get markedPaidAt => $composableBuilder(
      column: $table.markedPaidAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get confirmedAt => $composableBuilder(
      column: $table.confirmedAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get cancelledAt => $composableBuilder(
      column: $table.cancelledAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnFilters(column));
}

class $$SettlementsTableOrderingComposer
    extends Composer<_$AppDatabase, $SettlementsTable> {
  $$SettlementsTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get requesterId => $composableBuilder(
      column: $table.requesterId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get confirmerId => $composableBuilder(
      column: $table.confirmerId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get walletId => $composableBuilder(
      column: $table.walletId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get amount => $composableBuilder(
      column: $table.amount, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get currency => $composableBuilder(
      column: $table.currency, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get method => $composableBuilder(
      column: $table.method, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get status => $composableBuilder(
      column: $table.status, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get evidenceUrl => $composableBuilder(
      column: $table.evidenceUrl, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get confirmerNote => $composableBuilder(
      column: $table.confirmerNote,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get requestedAt => $composableBuilder(
      column: $table.requestedAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get markedPaidAt => $composableBuilder(
      column: $table.markedPaidAt,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get confirmedAt => $composableBuilder(
      column: $table.confirmedAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get cancelledAt => $composableBuilder(
      column: $table.cancelledAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnOrderings(column));
}

class $$SettlementsTableAnnotationComposer
    extends Composer<_$AppDatabase, $SettlementsTable> {
  $$SettlementsTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => column);

  GeneratedColumn<String> get requesterId => $composableBuilder(
      column: $table.requesterId, builder: (column) => column);

  GeneratedColumn<String> get confirmerId => $composableBuilder(
      column: $table.confirmerId, builder: (column) => column);

  GeneratedColumn<String> get walletId =>
      $composableBuilder(column: $table.walletId, builder: (column) => column);

  GeneratedColumn<int> get amount =>
      $composableBuilder(column: $table.amount, builder: (column) => column);

  GeneratedColumn<String> get currency =>
      $composableBuilder(column: $table.currency, builder: (column) => column);

  GeneratedColumn<String> get method =>
      $composableBuilder(column: $table.method, builder: (column) => column);

  GeneratedColumn<String> get status =>
      $composableBuilder(column: $table.status, builder: (column) => column);

  GeneratedColumn<String> get evidenceUrl => $composableBuilder(
      column: $table.evidenceUrl, builder: (column) => column);

  GeneratedColumn<String> get confirmerNote => $composableBuilder(
      column: $table.confirmerNote, builder: (column) => column);

  GeneratedColumn<DateTime> get requestedAt => $composableBuilder(
      column: $table.requestedAt, builder: (column) => column);

  GeneratedColumn<DateTime> get markedPaidAt => $composableBuilder(
      column: $table.markedPaidAt, builder: (column) => column);

  GeneratedColumn<DateTime> get confirmedAt => $composableBuilder(
      column: $table.confirmedAt, builder: (column) => column);

  GeneratedColumn<DateTime> get cancelledAt => $composableBuilder(
      column: $table.cancelledAt, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);

  GeneratedColumn<DateTime> get updatedAt =>
      $composableBuilder(column: $table.updatedAt, builder: (column) => column);
}

class $$SettlementsTableTableManager extends RootTableManager<
    _$AppDatabase,
    $SettlementsTable,
    Settlement,
    $$SettlementsTableFilterComposer,
    $$SettlementsTableOrderingComposer,
    $$SettlementsTableAnnotationComposer,
    $$SettlementsTableCreateCompanionBuilder,
    $$SettlementsTableUpdateCompanionBuilder,
    (Settlement, BaseReferences<_$AppDatabase, $SettlementsTable, Settlement>),
    Settlement,
    PrefetchHooks Function()> {
  $$SettlementsTableTableManager(_$AppDatabase db, $SettlementsTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$SettlementsTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$SettlementsTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$SettlementsTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> businessId = const Value.absent(),
            Value<String> requesterId = const Value.absent(),
            Value<String?> confirmerId = const Value.absent(),
            Value<String> walletId = const Value.absent(),
            Value<int> amount = const Value.absent(),
            Value<String> currency = const Value.absent(),
            Value<String> method = const Value.absent(),
            Value<String> status = const Value.absent(),
            Value<String?> evidenceUrl = const Value.absent(),
            Value<String?> confirmerNote = const Value.absent(),
            Value<DateTime> requestedAt = const Value.absent(),
            Value<DateTime?> markedPaidAt = const Value.absent(),
            Value<DateTime?> confirmedAt = const Value.absent(),
            Value<DateTime?> cancelledAt = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              SettlementsCompanion(
            id: id,
            businessId: businessId,
            requesterId: requesterId,
            confirmerId: confirmerId,
            walletId: walletId,
            amount: amount,
            currency: currency,
            method: method,
            status: status,
            evidenceUrl: evidenceUrl,
            confirmerNote: confirmerNote,
            requestedAt: requestedAt,
            markedPaidAt: markedPaidAt,
            confirmedAt: confirmedAt,
            cancelledAt: cancelledAt,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String businessId,
            required String requesterId,
            Value<String?> confirmerId = const Value.absent(),
            required String walletId,
            required int amount,
            required String currency,
            required String method,
            Value<String> status = const Value.absent(),
            Value<String?> evidenceUrl = const Value.absent(),
            Value<String?> confirmerNote = const Value.absent(),
            Value<DateTime> requestedAt = const Value.absent(),
            Value<DateTime?> markedPaidAt = const Value.absent(),
            Value<DateTime?> confirmedAt = const Value.absent(),
            Value<DateTime?> cancelledAt = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              SettlementsCompanion.insert(
            id: id,
            businessId: businessId,
            requesterId: requesterId,
            confirmerId: confirmerId,
            walletId: walletId,
            amount: amount,
            currency: currency,
            method: method,
            status: status,
            evidenceUrl: evidenceUrl,
            confirmerNote: confirmerNote,
            requestedAt: requestedAt,
            markedPaidAt: markedPaidAt,
            confirmedAt: confirmedAt,
            cancelledAt: cancelledAt,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$SettlementsTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $SettlementsTable,
    Settlement,
    $$SettlementsTableFilterComposer,
    $$SettlementsTableOrderingComposer,
    $$SettlementsTableAnnotationComposer,
    $$SettlementsTableCreateCompanionBuilder,
    $$SettlementsTableUpdateCompanionBuilder,
    (Settlement, BaseReferences<_$AppDatabase, $SettlementsTable, Settlement>),
    Settlement,
    PrefetchHooks Function()>;
typedef $$ChatThreadsTableCreateCompanionBuilder = ChatThreadsCompanion
    Function({
  required String id,
  required String businessId,
  Value<String?> orderId,
  Value<String?> title,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});
typedef $$ChatThreadsTableUpdateCompanionBuilder = ChatThreadsCompanion
    Function({
  Value<String> id,
  Value<String> businessId,
  Value<String?> orderId,
  Value<String?> title,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});

class $$ChatThreadsTableFilterComposer
    extends Composer<_$AppDatabase, $ChatThreadsTable> {
  $$ChatThreadsTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get orderId => $composableBuilder(
      column: $table.orderId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get title => $composableBuilder(
      column: $table.title, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnFilters(column));
}

class $$ChatThreadsTableOrderingComposer
    extends Composer<_$AppDatabase, $ChatThreadsTable> {
  $$ChatThreadsTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get orderId => $composableBuilder(
      column: $table.orderId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get title => $composableBuilder(
      column: $table.title, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnOrderings(column));
}

class $$ChatThreadsTableAnnotationComposer
    extends Composer<_$AppDatabase, $ChatThreadsTable> {
  $$ChatThreadsTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => column);

  GeneratedColumn<String> get orderId =>
      $composableBuilder(column: $table.orderId, builder: (column) => column);

  GeneratedColumn<String> get title =>
      $composableBuilder(column: $table.title, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);

  GeneratedColumn<DateTime> get updatedAt =>
      $composableBuilder(column: $table.updatedAt, builder: (column) => column);
}

class $$ChatThreadsTableTableManager extends RootTableManager<
    _$AppDatabase,
    $ChatThreadsTable,
    ChatThread,
    $$ChatThreadsTableFilterComposer,
    $$ChatThreadsTableOrderingComposer,
    $$ChatThreadsTableAnnotationComposer,
    $$ChatThreadsTableCreateCompanionBuilder,
    $$ChatThreadsTableUpdateCompanionBuilder,
    (ChatThread, BaseReferences<_$AppDatabase, $ChatThreadsTable, ChatThread>),
    ChatThread,
    PrefetchHooks Function()> {
  $$ChatThreadsTableTableManager(_$AppDatabase db, $ChatThreadsTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$ChatThreadsTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$ChatThreadsTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$ChatThreadsTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> businessId = const Value.absent(),
            Value<String?> orderId = const Value.absent(),
            Value<String?> title = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              ChatThreadsCompanion(
            id: id,
            businessId: businessId,
            orderId: orderId,
            title: title,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String businessId,
            Value<String?> orderId = const Value.absent(),
            Value<String?> title = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              ChatThreadsCompanion.insert(
            id: id,
            businessId: businessId,
            orderId: orderId,
            title: title,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$ChatThreadsTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $ChatThreadsTable,
    ChatThread,
    $$ChatThreadsTableFilterComposer,
    $$ChatThreadsTableOrderingComposer,
    $$ChatThreadsTableAnnotationComposer,
    $$ChatThreadsTableCreateCompanionBuilder,
    $$ChatThreadsTableUpdateCompanionBuilder,
    (ChatThread, BaseReferences<_$AppDatabase, $ChatThreadsTable, ChatThread>),
    ChatThread,
    PrefetchHooks Function()>;
typedef $$ChatParticipantsTableCreateCompanionBuilder
    = ChatParticipantsCompanion Function({
  required String id,
  required String threadId,
  required String userId,
  required String role,
  Value<DateTime> joinedAt,
  Value<DateTime?> lastReadAt,
  Value<int> rowid,
});
typedef $$ChatParticipantsTableUpdateCompanionBuilder
    = ChatParticipantsCompanion Function({
  Value<String> id,
  Value<String> threadId,
  Value<String> userId,
  Value<String> role,
  Value<DateTime> joinedAt,
  Value<DateTime?> lastReadAt,
  Value<int> rowid,
});

class $$ChatParticipantsTableFilterComposer
    extends Composer<_$AppDatabase, $ChatParticipantsTable> {
  $$ChatParticipantsTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get threadId => $composableBuilder(
      column: $table.threadId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get userId => $composableBuilder(
      column: $table.userId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get role => $composableBuilder(
      column: $table.role, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get joinedAt => $composableBuilder(
      column: $table.joinedAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get lastReadAt => $composableBuilder(
      column: $table.lastReadAt, builder: (column) => ColumnFilters(column));
}

class $$ChatParticipantsTableOrderingComposer
    extends Composer<_$AppDatabase, $ChatParticipantsTable> {
  $$ChatParticipantsTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get threadId => $composableBuilder(
      column: $table.threadId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get userId => $composableBuilder(
      column: $table.userId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get role => $composableBuilder(
      column: $table.role, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get joinedAt => $composableBuilder(
      column: $table.joinedAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get lastReadAt => $composableBuilder(
      column: $table.lastReadAt, builder: (column) => ColumnOrderings(column));
}

class $$ChatParticipantsTableAnnotationComposer
    extends Composer<_$AppDatabase, $ChatParticipantsTable> {
  $$ChatParticipantsTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get threadId =>
      $composableBuilder(column: $table.threadId, builder: (column) => column);

  GeneratedColumn<String> get userId =>
      $composableBuilder(column: $table.userId, builder: (column) => column);

  GeneratedColumn<String> get role =>
      $composableBuilder(column: $table.role, builder: (column) => column);

  GeneratedColumn<DateTime> get joinedAt =>
      $composableBuilder(column: $table.joinedAt, builder: (column) => column);

  GeneratedColumn<DateTime> get lastReadAt => $composableBuilder(
      column: $table.lastReadAt, builder: (column) => column);
}

class $$ChatParticipantsTableTableManager extends RootTableManager<
    _$AppDatabase,
    $ChatParticipantsTable,
    ChatParticipant,
    $$ChatParticipantsTableFilterComposer,
    $$ChatParticipantsTableOrderingComposer,
    $$ChatParticipantsTableAnnotationComposer,
    $$ChatParticipantsTableCreateCompanionBuilder,
    $$ChatParticipantsTableUpdateCompanionBuilder,
    (
      ChatParticipant,
      BaseReferences<_$AppDatabase, $ChatParticipantsTable, ChatParticipant>
    ),
    ChatParticipant,
    PrefetchHooks Function()> {
  $$ChatParticipantsTableTableManager(
      _$AppDatabase db, $ChatParticipantsTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$ChatParticipantsTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$ChatParticipantsTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$ChatParticipantsTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> threadId = const Value.absent(),
            Value<String> userId = const Value.absent(),
            Value<String> role = const Value.absent(),
            Value<DateTime> joinedAt = const Value.absent(),
            Value<DateTime?> lastReadAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              ChatParticipantsCompanion(
            id: id,
            threadId: threadId,
            userId: userId,
            role: role,
            joinedAt: joinedAt,
            lastReadAt: lastReadAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String threadId,
            required String userId,
            required String role,
            Value<DateTime> joinedAt = const Value.absent(),
            Value<DateTime?> lastReadAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              ChatParticipantsCompanion.insert(
            id: id,
            threadId: threadId,
            userId: userId,
            role: role,
            joinedAt: joinedAt,
            lastReadAt: lastReadAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$ChatParticipantsTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $ChatParticipantsTable,
    ChatParticipant,
    $$ChatParticipantsTableFilterComposer,
    $$ChatParticipantsTableOrderingComposer,
    $$ChatParticipantsTableAnnotationComposer,
    $$ChatParticipantsTableCreateCompanionBuilder,
    $$ChatParticipantsTableUpdateCompanionBuilder,
    (
      ChatParticipant,
      BaseReferences<_$AppDatabase, $ChatParticipantsTable, ChatParticipant>
    ),
    ChatParticipant,
    PrefetchHooks Function()>;
typedef $$ChatMessagesTableCreateCompanionBuilder = ChatMessagesCompanion
    Function({
  required String id,
  required String threadId,
  required String senderId,
  required String content,
  Value<String?> mediaUrl,
  Value<String?> mediaType,
  Value<DateTime> createdAt,
  Value<int> rowid,
});
typedef $$ChatMessagesTableUpdateCompanionBuilder = ChatMessagesCompanion
    Function({
  Value<String> id,
  Value<String> threadId,
  Value<String> senderId,
  Value<String> content,
  Value<String?> mediaUrl,
  Value<String?> mediaType,
  Value<DateTime> createdAt,
  Value<int> rowid,
});

class $$ChatMessagesTableFilterComposer
    extends Composer<_$AppDatabase, $ChatMessagesTable> {
  $$ChatMessagesTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get threadId => $composableBuilder(
      column: $table.threadId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get senderId => $composableBuilder(
      column: $table.senderId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get content => $composableBuilder(
      column: $table.content, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get mediaUrl => $composableBuilder(
      column: $table.mediaUrl, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get mediaType => $composableBuilder(
      column: $table.mediaType, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));
}

class $$ChatMessagesTableOrderingComposer
    extends Composer<_$AppDatabase, $ChatMessagesTable> {
  $$ChatMessagesTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get threadId => $composableBuilder(
      column: $table.threadId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get senderId => $composableBuilder(
      column: $table.senderId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get content => $composableBuilder(
      column: $table.content, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get mediaUrl => $composableBuilder(
      column: $table.mediaUrl, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get mediaType => $composableBuilder(
      column: $table.mediaType, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));
}

class $$ChatMessagesTableAnnotationComposer
    extends Composer<_$AppDatabase, $ChatMessagesTable> {
  $$ChatMessagesTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get threadId =>
      $composableBuilder(column: $table.threadId, builder: (column) => column);

  GeneratedColumn<String> get senderId =>
      $composableBuilder(column: $table.senderId, builder: (column) => column);

  GeneratedColumn<String> get content =>
      $composableBuilder(column: $table.content, builder: (column) => column);

  GeneratedColumn<String> get mediaUrl =>
      $composableBuilder(column: $table.mediaUrl, builder: (column) => column);

  GeneratedColumn<String> get mediaType =>
      $composableBuilder(column: $table.mediaType, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);
}

class $$ChatMessagesTableTableManager extends RootTableManager<
    _$AppDatabase,
    $ChatMessagesTable,
    ChatMessage,
    $$ChatMessagesTableFilterComposer,
    $$ChatMessagesTableOrderingComposer,
    $$ChatMessagesTableAnnotationComposer,
    $$ChatMessagesTableCreateCompanionBuilder,
    $$ChatMessagesTableUpdateCompanionBuilder,
    (
      ChatMessage,
      BaseReferences<_$AppDatabase, $ChatMessagesTable, ChatMessage>
    ),
    ChatMessage,
    PrefetchHooks Function()> {
  $$ChatMessagesTableTableManager(_$AppDatabase db, $ChatMessagesTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$ChatMessagesTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$ChatMessagesTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$ChatMessagesTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> threadId = const Value.absent(),
            Value<String> senderId = const Value.absent(),
            Value<String> content = const Value.absent(),
            Value<String?> mediaUrl = const Value.absent(),
            Value<String?> mediaType = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              ChatMessagesCompanion(
            id: id,
            threadId: threadId,
            senderId: senderId,
            content: content,
            mediaUrl: mediaUrl,
            mediaType: mediaType,
            createdAt: createdAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String threadId,
            required String senderId,
            required String content,
            Value<String?> mediaUrl = const Value.absent(),
            Value<String?> mediaType = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              ChatMessagesCompanion.insert(
            id: id,
            threadId: threadId,
            senderId: senderId,
            content: content,
            mediaUrl: mediaUrl,
            mediaType: mediaType,
            createdAt: createdAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$ChatMessagesTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $ChatMessagesTable,
    ChatMessage,
    $$ChatMessagesTableFilterComposer,
    $$ChatMessagesTableOrderingComposer,
    $$ChatMessagesTableAnnotationComposer,
    $$ChatMessagesTableCreateCompanionBuilder,
    $$ChatMessagesTableUpdateCompanionBuilder,
    (
      ChatMessage,
      BaseReferences<_$AppDatabase, $ChatMessagesTable, ChatMessage>
    ),
    ChatMessage,
    PrefetchHooks Function()>;
typedef $$BroadcastMessagesTableCreateCompanionBuilder
    = BroadcastMessagesCompanion Function({
  required String id,
  required String businessId,
  required String senderId,
  required String title,
  required String content,
  Value<String?> mediaUrl,
  Value<DateTime> sentAt,
  Value<int> rowid,
});
typedef $$BroadcastMessagesTableUpdateCompanionBuilder
    = BroadcastMessagesCompanion Function({
  Value<String> id,
  Value<String> businessId,
  Value<String> senderId,
  Value<String> title,
  Value<String> content,
  Value<String?> mediaUrl,
  Value<DateTime> sentAt,
  Value<int> rowid,
});

class $$BroadcastMessagesTableFilterComposer
    extends Composer<_$AppDatabase, $BroadcastMessagesTable> {
  $$BroadcastMessagesTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get senderId => $composableBuilder(
      column: $table.senderId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get title => $composableBuilder(
      column: $table.title, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get content => $composableBuilder(
      column: $table.content, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get mediaUrl => $composableBuilder(
      column: $table.mediaUrl, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get sentAt => $composableBuilder(
      column: $table.sentAt, builder: (column) => ColumnFilters(column));
}

class $$BroadcastMessagesTableOrderingComposer
    extends Composer<_$AppDatabase, $BroadcastMessagesTable> {
  $$BroadcastMessagesTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get senderId => $composableBuilder(
      column: $table.senderId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get title => $composableBuilder(
      column: $table.title, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get content => $composableBuilder(
      column: $table.content, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get mediaUrl => $composableBuilder(
      column: $table.mediaUrl, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get sentAt => $composableBuilder(
      column: $table.sentAt, builder: (column) => ColumnOrderings(column));
}

class $$BroadcastMessagesTableAnnotationComposer
    extends Composer<_$AppDatabase, $BroadcastMessagesTable> {
  $$BroadcastMessagesTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => column);

  GeneratedColumn<String> get senderId =>
      $composableBuilder(column: $table.senderId, builder: (column) => column);

  GeneratedColumn<String> get title =>
      $composableBuilder(column: $table.title, builder: (column) => column);

  GeneratedColumn<String> get content =>
      $composableBuilder(column: $table.content, builder: (column) => column);

  GeneratedColumn<String> get mediaUrl =>
      $composableBuilder(column: $table.mediaUrl, builder: (column) => column);

  GeneratedColumn<DateTime> get sentAt =>
      $composableBuilder(column: $table.sentAt, builder: (column) => column);
}

class $$BroadcastMessagesTableTableManager extends RootTableManager<
    _$AppDatabase,
    $BroadcastMessagesTable,
    BroadcastMessage,
    $$BroadcastMessagesTableFilterComposer,
    $$BroadcastMessagesTableOrderingComposer,
    $$BroadcastMessagesTableAnnotationComposer,
    $$BroadcastMessagesTableCreateCompanionBuilder,
    $$BroadcastMessagesTableUpdateCompanionBuilder,
    (
      BroadcastMessage,
      BaseReferences<_$AppDatabase, $BroadcastMessagesTable, BroadcastMessage>
    ),
    BroadcastMessage,
    PrefetchHooks Function()> {
  $$BroadcastMessagesTableTableManager(
      _$AppDatabase db, $BroadcastMessagesTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$BroadcastMessagesTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$BroadcastMessagesTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$BroadcastMessagesTableAnnotationComposer(
                  $db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> businessId = const Value.absent(),
            Value<String> senderId = const Value.absent(),
            Value<String> title = const Value.absent(),
            Value<String> content = const Value.absent(),
            Value<String?> mediaUrl = const Value.absent(),
            Value<DateTime> sentAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              BroadcastMessagesCompanion(
            id: id,
            businessId: businessId,
            senderId: senderId,
            title: title,
            content: content,
            mediaUrl: mediaUrl,
            sentAt: sentAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String businessId,
            required String senderId,
            required String title,
            required String content,
            Value<String?> mediaUrl = const Value.absent(),
            Value<DateTime> sentAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              BroadcastMessagesCompanion.insert(
            id: id,
            businessId: businessId,
            senderId: senderId,
            title: title,
            content: content,
            mediaUrl: mediaUrl,
            sentAt: sentAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$BroadcastMessagesTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $BroadcastMessagesTable,
    BroadcastMessage,
    $$BroadcastMessagesTableFilterComposer,
    $$BroadcastMessagesTableOrderingComposer,
    $$BroadcastMessagesTableAnnotationComposer,
    $$BroadcastMessagesTableCreateCompanionBuilder,
    $$BroadcastMessagesTableUpdateCompanionBuilder,
    (
      BroadcastMessage,
      BaseReferences<_$AppDatabase, $BroadcastMessagesTable, BroadcastMessage>
    ),
    BroadcastMessage,
    PrefetchHooks Function()>;
typedef $$SyncQueueTableCreateCompanionBuilder = SyncQueueCompanion Function({
  Value<int> id,
  required String entityType,
  required String entityId,
  required String operation,
  required String payloadJson,
  required String idempotencyKey,
  Value<String> status,
  Value<int> retryCount,
  Value<DateTime> createdAt,
  Value<DateTime?> syncedAt,
});
typedef $$SyncQueueTableUpdateCompanionBuilder = SyncQueueCompanion Function({
  Value<int> id,
  Value<String> entityType,
  Value<String> entityId,
  Value<String> operation,
  Value<String> payloadJson,
  Value<String> idempotencyKey,
  Value<String> status,
  Value<int> retryCount,
  Value<DateTime> createdAt,
  Value<DateTime?> syncedAt,
});

class $$SyncQueueTableFilterComposer
    extends Composer<_$AppDatabase, $SyncQueueTable> {
  $$SyncQueueTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<int> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get entityType => $composableBuilder(
      column: $table.entityType, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get entityId => $composableBuilder(
      column: $table.entityId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get operation => $composableBuilder(
      column: $table.operation, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get payloadJson => $composableBuilder(
      column: $table.payloadJson, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get idempotencyKey => $composableBuilder(
      column: $table.idempotencyKey,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get status => $composableBuilder(
      column: $table.status, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get retryCount => $composableBuilder(
      column: $table.retryCount, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get syncedAt => $composableBuilder(
      column: $table.syncedAt, builder: (column) => ColumnFilters(column));
}

class $$SyncQueueTableOrderingComposer
    extends Composer<_$AppDatabase, $SyncQueueTable> {
  $$SyncQueueTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<int> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get entityType => $composableBuilder(
      column: $table.entityType, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get entityId => $composableBuilder(
      column: $table.entityId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get operation => $composableBuilder(
      column: $table.operation, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get payloadJson => $composableBuilder(
      column: $table.payloadJson, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get idempotencyKey => $composableBuilder(
      column: $table.idempotencyKey,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get status => $composableBuilder(
      column: $table.status, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get retryCount => $composableBuilder(
      column: $table.retryCount, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get syncedAt => $composableBuilder(
      column: $table.syncedAt, builder: (column) => ColumnOrderings(column));
}

class $$SyncQueueTableAnnotationComposer
    extends Composer<_$AppDatabase, $SyncQueueTable> {
  $$SyncQueueTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<int> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get entityType => $composableBuilder(
      column: $table.entityType, builder: (column) => column);

  GeneratedColumn<String> get entityId =>
      $composableBuilder(column: $table.entityId, builder: (column) => column);

  GeneratedColumn<String> get operation =>
      $composableBuilder(column: $table.operation, builder: (column) => column);

  GeneratedColumn<String> get payloadJson => $composableBuilder(
      column: $table.payloadJson, builder: (column) => column);

  GeneratedColumn<String> get idempotencyKey => $composableBuilder(
      column: $table.idempotencyKey, builder: (column) => column);

  GeneratedColumn<String> get status =>
      $composableBuilder(column: $table.status, builder: (column) => column);

  GeneratedColumn<int> get retryCount => $composableBuilder(
      column: $table.retryCount, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);

  GeneratedColumn<DateTime> get syncedAt =>
      $composableBuilder(column: $table.syncedAt, builder: (column) => column);
}

class $$SyncQueueTableTableManager extends RootTableManager<
    _$AppDatabase,
    $SyncQueueTable,
    SyncQueueData,
    $$SyncQueueTableFilterComposer,
    $$SyncQueueTableOrderingComposer,
    $$SyncQueueTableAnnotationComposer,
    $$SyncQueueTableCreateCompanionBuilder,
    $$SyncQueueTableUpdateCompanionBuilder,
    (
      SyncQueueData,
      BaseReferences<_$AppDatabase, $SyncQueueTable, SyncQueueData>
    ),
    SyncQueueData,
    PrefetchHooks Function()> {
  $$SyncQueueTableTableManager(_$AppDatabase db, $SyncQueueTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$SyncQueueTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$SyncQueueTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$SyncQueueTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<int> id = const Value.absent(),
            Value<String> entityType = const Value.absent(),
            Value<String> entityId = const Value.absent(),
            Value<String> operation = const Value.absent(),
            Value<String> payloadJson = const Value.absent(),
            Value<String> idempotencyKey = const Value.absent(),
            Value<String> status = const Value.absent(),
            Value<int> retryCount = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime?> syncedAt = const Value.absent(),
          }) =>
              SyncQueueCompanion(
            id: id,
            entityType: entityType,
            entityId: entityId,
            operation: operation,
            payloadJson: payloadJson,
            idempotencyKey: idempotencyKey,
            status: status,
            retryCount: retryCount,
            createdAt: createdAt,
            syncedAt: syncedAt,
          ),
          createCompanionCallback: ({
            Value<int> id = const Value.absent(),
            required String entityType,
            required String entityId,
            required String operation,
            required String payloadJson,
            required String idempotencyKey,
            Value<String> status = const Value.absent(),
            Value<int> retryCount = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime?> syncedAt = const Value.absent(),
          }) =>
              SyncQueueCompanion.insert(
            id: id,
            entityType: entityType,
            entityId: entityId,
            operation: operation,
            payloadJson: payloadJson,
            idempotencyKey: idempotencyKey,
            status: status,
            retryCount: retryCount,
            createdAt: createdAt,
            syncedAt: syncedAt,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$SyncQueueTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $SyncQueueTable,
    SyncQueueData,
    $$SyncQueueTableFilterComposer,
    $$SyncQueueTableOrderingComposer,
    $$SyncQueueTableAnnotationComposer,
    $$SyncQueueTableCreateCompanionBuilder,
    $$SyncQueueTableUpdateCompanionBuilder,
    (
      SyncQueueData,
      BaseReferences<_$AppDatabase, $SyncQueueTable, SyncQueueData>
    ),
    SyncQueueData,
    PrefetchHooks Function()>;
typedef $$SecurityEventsTableCreateCompanionBuilder = SecurityEventsCompanion
    Function({
  required String id,
  Value<String?> businessId,
  Value<String?> userId,
  required String eventType,
  required String severity,
  required String description,
  Value<String?> metadata,
  Value<String?> ipAddress,
  Value<String?> userAgent,
  Value<DateTime> createdAt,
  Value<int> rowid,
});
typedef $$SecurityEventsTableUpdateCompanionBuilder = SecurityEventsCompanion
    Function({
  Value<String> id,
  Value<String?> businessId,
  Value<String?> userId,
  Value<String> eventType,
  Value<String> severity,
  Value<String> description,
  Value<String?> metadata,
  Value<String?> ipAddress,
  Value<String?> userAgent,
  Value<DateTime> createdAt,
  Value<int> rowid,
});

class $$SecurityEventsTableFilterComposer
    extends Composer<_$AppDatabase, $SecurityEventsTable> {
  $$SecurityEventsTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get userId => $composableBuilder(
      column: $table.userId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get eventType => $composableBuilder(
      column: $table.eventType, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get severity => $composableBuilder(
      column: $table.severity, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get description => $composableBuilder(
      column: $table.description, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get metadata => $composableBuilder(
      column: $table.metadata, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get ipAddress => $composableBuilder(
      column: $table.ipAddress, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get userAgent => $composableBuilder(
      column: $table.userAgent, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));
}

class $$SecurityEventsTableOrderingComposer
    extends Composer<_$AppDatabase, $SecurityEventsTable> {
  $$SecurityEventsTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get userId => $composableBuilder(
      column: $table.userId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get eventType => $composableBuilder(
      column: $table.eventType, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get severity => $composableBuilder(
      column: $table.severity, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get description => $composableBuilder(
      column: $table.description, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get metadata => $composableBuilder(
      column: $table.metadata, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get ipAddress => $composableBuilder(
      column: $table.ipAddress, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get userAgent => $composableBuilder(
      column: $table.userAgent, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));
}

class $$SecurityEventsTableAnnotationComposer
    extends Composer<_$AppDatabase, $SecurityEventsTable> {
  $$SecurityEventsTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => column);

  GeneratedColumn<String> get userId =>
      $composableBuilder(column: $table.userId, builder: (column) => column);

  GeneratedColumn<String> get eventType =>
      $composableBuilder(column: $table.eventType, builder: (column) => column);

  GeneratedColumn<String> get severity =>
      $composableBuilder(column: $table.severity, builder: (column) => column);

  GeneratedColumn<String> get description => $composableBuilder(
      column: $table.description, builder: (column) => column);

  GeneratedColumn<String> get metadata =>
      $composableBuilder(column: $table.metadata, builder: (column) => column);

  GeneratedColumn<String> get ipAddress =>
      $composableBuilder(column: $table.ipAddress, builder: (column) => column);

  GeneratedColumn<String> get userAgent =>
      $composableBuilder(column: $table.userAgent, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);
}

class $$SecurityEventsTableTableManager extends RootTableManager<
    _$AppDatabase,
    $SecurityEventsTable,
    SecurityEvent,
    $$SecurityEventsTableFilterComposer,
    $$SecurityEventsTableOrderingComposer,
    $$SecurityEventsTableAnnotationComposer,
    $$SecurityEventsTableCreateCompanionBuilder,
    $$SecurityEventsTableUpdateCompanionBuilder,
    (
      SecurityEvent,
      BaseReferences<_$AppDatabase, $SecurityEventsTable, SecurityEvent>
    ),
    SecurityEvent,
    PrefetchHooks Function()> {
  $$SecurityEventsTableTableManager(
      _$AppDatabase db, $SecurityEventsTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$SecurityEventsTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$SecurityEventsTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$SecurityEventsTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String?> businessId = const Value.absent(),
            Value<String?> userId = const Value.absent(),
            Value<String> eventType = const Value.absent(),
            Value<String> severity = const Value.absent(),
            Value<String> description = const Value.absent(),
            Value<String?> metadata = const Value.absent(),
            Value<String?> ipAddress = const Value.absent(),
            Value<String?> userAgent = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              SecurityEventsCompanion(
            id: id,
            businessId: businessId,
            userId: userId,
            eventType: eventType,
            severity: severity,
            description: description,
            metadata: metadata,
            ipAddress: ipAddress,
            userAgent: userAgent,
            createdAt: createdAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            Value<String?> businessId = const Value.absent(),
            Value<String?> userId = const Value.absent(),
            required String eventType,
            required String severity,
            required String description,
            Value<String?> metadata = const Value.absent(),
            Value<String?> ipAddress = const Value.absent(),
            Value<String?> userAgent = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              SecurityEventsCompanion.insert(
            id: id,
            businessId: businessId,
            userId: userId,
            eventType: eventType,
            severity: severity,
            description: description,
            metadata: metadata,
            ipAddress: ipAddress,
            userAgent: userAgent,
            createdAt: createdAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$SecurityEventsTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $SecurityEventsTable,
    SecurityEvent,
    $$SecurityEventsTableFilterComposer,
    $$SecurityEventsTableOrderingComposer,
    $$SecurityEventsTableAnnotationComposer,
    $$SecurityEventsTableCreateCompanionBuilder,
    $$SecurityEventsTableUpdateCompanionBuilder,
    (
      SecurityEvent,
      BaseReferences<_$AppDatabase, $SecurityEventsTable, SecurityEvent>
    ),
    SecurityEvent,
    PrefetchHooks Function()>;
typedef $$ReputationScoresTableCreateCompanionBuilder
    = ReputationScoresCompanion Function({
  required String id,
  required String businessId,
  required String userId,
  required String role,
  Value<double> paymentPunctuality,
  Value<double> conversionRate,
  Value<double> closureRate,
  Value<int> avgResponseTime,
  Value<int> totalOrders,
  Value<int> completedOrders,
  Value<int> expiredOrders,
  Value<int> disputedSettlements,
  Value<DateTime> calculatedAt,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});
typedef $$ReputationScoresTableUpdateCompanionBuilder
    = ReputationScoresCompanion Function({
  Value<String> id,
  Value<String> businessId,
  Value<String> userId,
  Value<String> role,
  Value<double> paymentPunctuality,
  Value<double> conversionRate,
  Value<double> closureRate,
  Value<int> avgResponseTime,
  Value<int> totalOrders,
  Value<int> completedOrders,
  Value<int> expiredOrders,
  Value<int> disputedSettlements,
  Value<DateTime> calculatedAt,
  Value<DateTime> createdAt,
  Value<DateTime> updatedAt,
  Value<int> rowid,
});

class $$ReputationScoresTableFilterComposer
    extends Composer<_$AppDatabase, $ReputationScoresTable> {
  $$ReputationScoresTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get userId => $composableBuilder(
      column: $table.userId, builder: (column) => ColumnFilters(column));

  ColumnFilters<String> get role => $composableBuilder(
      column: $table.role, builder: (column) => ColumnFilters(column));

  ColumnFilters<double> get paymentPunctuality => $composableBuilder(
      column: $table.paymentPunctuality,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<double> get conversionRate => $composableBuilder(
      column: $table.conversionRate,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<double> get closureRate => $composableBuilder(
      column: $table.closureRate, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get avgResponseTime => $composableBuilder(
      column: $table.avgResponseTime,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get totalOrders => $composableBuilder(
      column: $table.totalOrders, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get completedOrders => $composableBuilder(
      column: $table.completedOrders,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get expiredOrders => $composableBuilder(
      column: $table.expiredOrders, builder: (column) => ColumnFilters(column));

  ColumnFilters<int> get disputedSettlements => $composableBuilder(
      column: $table.disputedSettlements,
      builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get calculatedAt => $composableBuilder(
      column: $table.calculatedAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnFilters(column));

  ColumnFilters<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnFilters(column));
}

class $$ReputationScoresTableOrderingComposer
    extends Composer<_$AppDatabase, $ReputationScoresTable> {
  $$ReputationScoresTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get id => $composableBuilder(
      column: $table.id, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get userId => $composableBuilder(
      column: $table.userId, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<String> get role => $composableBuilder(
      column: $table.role, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<double> get paymentPunctuality => $composableBuilder(
      column: $table.paymentPunctuality,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<double> get conversionRate => $composableBuilder(
      column: $table.conversionRate,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<double> get closureRate => $composableBuilder(
      column: $table.closureRate, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get avgResponseTime => $composableBuilder(
      column: $table.avgResponseTime,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get totalOrders => $composableBuilder(
      column: $table.totalOrders, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get completedOrders => $composableBuilder(
      column: $table.completedOrders,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get expiredOrders => $composableBuilder(
      column: $table.expiredOrders,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<int> get disputedSettlements => $composableBuilder(
      column: $table.disputedSettlements,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get calculatedAt => $composableBuilder(
      column: $table.calculatedAt,
      builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get createdAt => $composableBuilder(
      column: $table.createdAt, builder: (column) => ColumnOrderings(column));

  ColumnOrderings<DateTime> get updatedAt => $composableBuilder(
      column: $table.updatedAt, builder: (column) => ColumnOrderings(column));
}

class $$ReputationScoresTableAnnotationComposer
    extends Composer<_$AppDatabase, $ReputationScoresTable> {
  $$ReputationScoresTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);

  GeneratedColumn<String> get businessId => $composableBuilder(
      column: $table.businessId, builder: (column) => column);

  GeneratedColumn<String> get userId =>
      $composableBuilder(column: $table.userId, builder: (column) => column);

  GeneratedColumn<String> get role =>
      $composableBuilder(column: $table.role, builder: (column) => column);

  GeneratedColumn<double> get paymentPunctuality => $composableBuilder(
      column: $table.paymentPunctuality, builder: (column) => column);

  GeneratedColumn<double> get conversionRate => $composableBuilder(
      column: $table.conversionRate, builder: (column) => column);

  GeneratedColumn<double> get closureRate => $composableBuilder(
      column: $table.closureRate, builder: (column) => column);

  GeneratedColumn<int> get avgResponseTime => $composableBuilder(
      column: $table.avgResponseTime, builder: (column) => column);

  GeneratedColumn<int> get totalOrders => $composableBuilder(
      column: $table.totalOrders, builder: (column) => column);

  GeneratedColumn<int> get completedOrders => $composableBuilder(
      column: $table.completedOrders, builder: (column) => column);

  GeneratedColumn<int> get expiredOrders => $composableBuilder(
      column: $table.expiredOrders, builder: (column) => column);

  GeneratedColumn<int> get disputedSettlements => $composableBuilder(
      column: $table.disputedSettlements, builder: (column) => column);

  GeneratedColumn<DateTime> get calculatedAt => $composableBuilder(
      column: $table.calculatedAt, builder: (column) => column);

  GeneratedColumn<DateTime> get createdAt =>
      $composableBuilder(column: $table.createdAt, builder: (column) => column);

  GeneratedColumn<DateTime> get updatedAt =>
      $composableBuilder(column: $table.updatedAt, builder: (column) => column);
}

class $$ReputationScoresTableTableManager extends RootTableManager<
    _$AppDatabase,
    $ReputationScoresTable,
    ReputationScore,
    $$ReputationScoresTableFilterComposer,
    $$ReputationScoresTableOrderingComposer,
    $$ReputationScoresTableAnnotationComposer,
    $$ReputationScoresTableCreateCompanionBuilder,
    $$ReputationScoresTableUpdateCompanionBuilder,
    (
      ReputationScore,
      BaseReferences<_$AppDatabase, $ReputationScoresTable, ReputationScore>
    ),
    ReputationScore,
    PrefetchHooks Function()> {
  $$ReputationScoresTableTableManager(
      _$AppDatabase db, $ReputationScoresTable table)
      : super(TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$ReputationScoresTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$ReputationScoresTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$ReputationScoresTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback: ({
            Value<String> id = const Value.absent(),
            Value<String> businessId = const Value.absent(),
            Value<String> userId = const Value.absent(),
            Value<String> role = const Value.absent(),
            Value<double> paymentPunctuality = const Value.absent(),
            Value<double> conversionRate = const Value.absent(),
            Value<double> closureRate = const Value.absent(),
            Value<int> avgResponseTime = const Value.absent(),
            Value<int> totalOrders = const Value.absent(),
            Value<int> completedOrders = const Value.absent(),
            Value<int> expiredOrders = const Value.absent(),
            Value<int> disputedSettlements = const Value.absent(),
            Value<DateTime> calculatedAt = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              ReputationScoresCompanion(
            id: id,
            businessId: businessId,
            userId: userId,
            role: role,
            paymentPunctuality: paymentPunctuality,
            conversionRate: conversionRate,
            closureRate: closureRate,
            avgResponseTime: avgResponseTime,
            totalOrders: totalOrders,
            completedOrders: completedOrders,
            expiredOrders: expiredOrders,
            disputedSettlements: disputedSettlements,
            calculatedAt: calculatedAt,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          createCompanionCallback: ({
            required String id,
            required String businessId,
            required String userId,
            required String role,
            Value<double> paymentPunctuality = const Value.absent(),
            Value<double> conversionRate = const Value.absent(),
            Value<double> closureRate = const Value.absent(),
            Value<int> avgResponseTime = const Value.absent(),
            Value<int> totalOrders = const Value.absent(),
            Value<int> completedOrders = const Value.absent(),
            Value<int> expiredOrders = const Value.absent(),
            Value<int> disputedSettlements = const Value.absent(),
            Value<DateTime> calculatedAt = const Value.absent(),
            Value<DateTime> createdAt = const Value.absent(),
            Value<DateTime> updatedAt = const Value.absent(),
            Value<int> rowid = const Value.absent(),
          }) =>
              ReputationScoresCompanion.insert(
            id: id,
            businessId: businessId,
            userId: userId,
            role: role,
            paymentPunctuality: paymentPunctuality,
            conversionRate: conversionRate,
            closureRate: closureRate,
            avgResponseTime: avgResponseTime,
            totalOrders: totalOrders,
            completedOrders: completedOrders,
            expiredOrders: expiredOrders,
            disputedSettlements: disputedSettlements,
            calculatedAt: calculatedAt,
            createdAt: createdAt,
            updatedAt: updatedAt,
            rowid: rowid,
          ),
          withReferenceMapper: (p0) => p0
              .map((e) => (e.readTable(table), BaseReferences(db, table, e)))
              .toList(),
          prefetchHooksCallback: null,
        ));
}

typedef $$ReputationScoresTableProcessedTableManager = ProcessedTableManager<
    _$AppDatabase,
    $ReputationScoresTable,
    ReputationScore,
    $$ReputationScoresTableFilterComposer,
    $$ReputationScoresTableOrderingComposer,
    $$ReputationScoresTableAnnotationComposer,
    $$ReputationScoresTableCreateCompanionBuilder,
    $$ReputationScoresTableUpdateCompanionBuilder,
    (
      ReputationScore,
      BaseReferences<_$AppDatabase, $ReputationScoresTable, ReputationScore>
    ),
    ReputationScore,
    PrefetchHooks Function()>;

class $AppDatabaseManager {
  final _$AppDatabase _db;
  $AppDatabaseManager(this._db);
  $$UsersTableTableManager get users =>
      $$UsersTableTableManager(_db, _db.users);
  $$BusinessesTableTableManager get businesses =>
      $$BusinessesTableTableManager(_db, _db.businesses);
  $$BusinessMembersTableTableManager get businessMembers =>
      $$BusinessMembersTableTableManager(_db, _db.businessMembers);
  $$ItemsTableTableManager get items =>
      $$ItemsTableTableManager(_db, _db.items);
  $$OrdersTableTableManager get orders =>
      $$OrdersTableTableManager(_db, _db.orders);
  $$OrderItemsTableTableManager get orderItems =>
      $$OrderItemsTableTableManager(_db, _db.orderItems);
  $$OrderEventsTableTableManager get orderEvents =>
      $$OrderEventsTableTableManager(_db, _db.orderEvents);
  $$WalletsTableTableManager get wallets =>
      $$WalletsTableTableManager(_db, _db.wallets);
  $$WalletTransactionsTableTableManager get walletTransactions =>
      $$WalletTransactionsTableTableManager(_db, _db.walletTransactions);
  $$SettlementsTableTableManager get settlements =>
      $$SettlementsTableTableManager(_db, _db.settlements);
  $$ChatThreadsTableTableManager get chatThreads =>
      $$ChatThreadsTableTableManager(_db, _db.chatThreads);
  $$ChatParticipantsTableTableManager get chatParticipants =>
      $$ChatParticipantsTableTableManager(_db, _db.chatParticipants);
  $$ChatMessagesTableTableManager get chatMessages =>
      $$ChatMessagesTableTableManager(_db, _db.chatMessages);
  $$BroadcastMessagesTableTableManager get broadcastMessages =>
      $$BroadcastMessagesTableTableManager(_db, _db.broadcastMessages);
  $$SyncQueueTableTableManager get syncQueue =>
      $$SyncQueueTableTableManager(_db, _db.syncQueue);
  $$SecurityEventsTableTableManager get securityEvents =>
      $$SecurityEventsTableTableManager(_db, _db.securityEvents);
  $$ReputationScoresTableTableManager get reputationScores =>
      $$ReputationScoresTableTableManager(_db, _db.reputationScores);
}
