import { CustomType as $CustomType } from "../gleam.mjs";

export class Landing extends $CustomType {}
export const Screen$Landing = () => new Landing();
export const Screen$isLanding = (value) => value instanceof Landing;

export class Login extends $CustomType {}
export const Screen$Login = () => new Login();
export const Screen$isLogin = (value) => value instanceof Login;

export class Signup extends $CustomType {}
export const Screen$Signup = () => new Signup();
export const Screen$isSignup = (value) => value instanceof Signup;

export class Home extends $CustomType {}
export const Screen$Home = () => new Home();
export const Screen$isHome = (value) => value instanceof Home;

export class Archive extends $CustomType {}
export const Screen$Archive = () => new Archive();
export const Screen$isArchive = (value) => value instanceof Archive;

export class Spaces extends $CustomType {}
export const Screen$Spaces = () => new Spaces();
export const Screen$isSpaces = (value) => value instanceof Spaces;

export class SpaceDetail extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Screen$SpaceDetail = ($0) => new SpaceDetail($0);
export const Screen$isSpaceDetail = (value) => value instanceof SpaceDetail;
export const Screen$SpaceDetail$0 = (value) => value[0];

export class Graph extends $CustomType {}
export const Screen$Graph = () => new Graph();
export const Screen$isGraph = (value) => value instanceof Graph;

export class Serendipity extends $CustomType {}
export const Screen$Serendipity = () => new Serendipity();
export const Screen$isSerendipity = (value) => value instanceof Serendipity;

export class Review extends $CustomType {}
export const Screen$Review = () => new Review();
export const Screen$isReview = (value) => value instanceof Review;

export class Settings extends $CustomType {}
export const Screen$Settings = () => new Settings();
export const Screen$isSettings = (value) => value instanceof Settings;

export class Trash extends $CustomType {}
export const Screen$Trash = () => new Trash();
export const Screen$isTrash = (value) => value instanceof Trash;

export class Editor extends $CustomType {}
export const Screen$Editor = () => new Editor();
export const Screen$isEditor = (value) => value instanceof Editor;

export class Storybook extends $CustomType {}
export const Screen$Storybook = () => new Storybook();
export const Screen$isStorybook = (value) => value instanceof Storybook;

export class NotFound extends $CustomType {}
export const Screen$NotFound = () => new NotFound();
export const Screen$isNotFound = (value) => value instanceof NotFound;

export class Constellation extends $CustomType {}
export const GraphRenderer$Constellation = () => new Constellation();
export const GraphRenderer$isConstellation = (value) =>
  value instanceof Constellation;

export class Outline extends $CustomType {}
export const GraphRenderer$Outline = () => new Outline();
export const GraphRenderer$isOutline = (value) => value instanceof Outline;

export class Default extends $CustomType {}
export const Theme$Default = () => new Default();
export const Theme$isDefault = (value) => value instanceof Default;

export class Byoa extends $CustomType {}
export const Theme$Byoa = () => new Byoa();
export const Theme$isByoa = (value) => value instanceof Byoa;

export class Brutalist extends $CustomType {}
export const Theme$Brutalist = () => new Brutalist();
export const Theme$isBrutalist = (value) => value instanceof Brutalist;

export class Neubrutalism extends $CustomType {}
export const Theme$Neubrutalism = () => new Neubrutalism();
export const Theme$isNeubrutalism = (value) => value instanceof Neubrutalism;

export class Muji extends $CustomType {}
export const Theme$Muji = () => new Muji();
export const Theme$isMuji = (value) => value instanceof Muji;

export class Glassmorphism extends $CustomType {}
export const Theme$Glassmorphism = () => new Glassmorphism();
export const Theme$isGlassmorphism = (value) => value instanceof Glassmorphism;

export class Nasa extends $CustomType {}
export const Theme$Nasa = () => new Nasa();
export const Theme$isNasa = (value) => value instanceof Nasa;

export class Nord extends $CustomType {}
export const Theme$Nord = () => new Nord();
export const Theme$isNord = (value) => value instanceof Nord;

export class RetroTerminal extends $CustomType {}
export const Theme$RetroTerminal = () => new RetroTerminal();
export const Theme$isRetroTerminal = (value) => value instanceof RetroTerminal;

export class Dark extends $CustomType {}
export const Theme$Dark = () => new Dark();
export const Theme$isDark = (value) => value instanceof Dark;

export class SkinDefault extends $CustomType {}
export const Skin$SkinDefault = () => new SkinDefault();
export const Skin$isSkinDefault = (value) => value instanceof SkinDefault;

export class Shadcn extends $CustomType {}
export const Skin$Shadcn = () => new Shadcn();
export const Skin$isShadcn = (value) => value instanceof Shadcn;

export class Material extends $CustomType {}
export const Skin$Material = () => new Material();
export const Skin$isMaterial = (value) => value instanceof Material;

export class SkinBrutalist extends $CustomType {}
export const Skin$SkinBrutalist = () => new SkinBrutalist();
export const Skin$isSkinBrutalist = (value) => value instanceof SkinBrutalist;

export class Glassmorphic extends $CustomType {}
export const Skin$Glassmorphic = () => new Glassmorphic();
export const Skin$isGlassmorphic = (value) => value instanceof Glassmorphic;

export class Native extends $CustomType {}
export const Skin$Native = () => new Native();
export const Skin$isNative = (value) => value instanceof Native;

export class Editorial extends $CustomType {}
export const Typography$Editorial = () => new Editorial();
export const Typography$isEditorial = (value) => value instanceof Editorial;

export class Technical extends $CustomType {}
export const Typography$Technical = () => new Technical();
export const Typography$isTechnical = (value) => value instanceof Technical;

export class Warm extends $CustomType {}
export const Typography$Warm = () => new Warm();
export const Typography$isWarm = (value) => value instanceof Warm;

export class Helvetica extends $CustomType {}
export const Typography$Helvetica = () => new Helvetica();
export const Typography$isHelvetica = (value) => value instanceof Helvetica;

export class InterMono extends $CustomType {}
export const Typography$InterMono = () => new InterMono();
export const Typography$isInterMono = (value) => value instanceof InterMono;

export class Cobalt extends $CustomType {}
export const Accent$Cobalt = () => new Cobalt();
export const Accent$isCobalt = (value) => value instanceof Cobalt;

export class Ember extends $CustomType {}
export const Accent$Ember = () => new Ember();
export const Accent$isEmber = (value) => value instanceof Ember;

export class Moss extends $CustomType {}
export const Accent$Moss = () => new Moss();
export const Accent$isMoss = (value) => value instanceof Moss;

export class Rose extends $CustomType {}
export const Accent$Rose = () => new Rose();
export const Accent$isRose = (value) => value instanceof Rose;

export class Compact extends $CustomType {}
export const Density$Compact = () => new Compact();
export const Density$isCompact = (value) => value instanceof Compact;

export class Cozy extends $CustomType {}
export const Density$Cozy = () => new Cozy();
export const Density$isCozy = (value) => value instanceof Cozy;

export class Active extends $CustomType {}
export const CardStatus$Active = () => new Active();
export const CardStatus$isActive = (value) => value instanceof Active;

export class Archived extends $CustomType {}
export const CardStatus$Archived = () => new Archived();
export const CardStatus$isArchived = (value) => value instanceof Archived;

export class Trashed extends $CustomType {}
export const CardStatus$Trashed = () => new Trashed();
export const CardStatus$isTrashed = (value) => value instanceof Trashed;

export class Article extends $CustomType {}
export const CardType$Article = () => new Article();
export const CardType$isArticle = (value) => value instanceof Article;

export class Image extends $CustomType {}
export const CardType$Image = () => new Image();
export const CardType$isImage = (value) => value instanceof Image;

export class Video extends $CustomType {}
export const CardType$Video = () => new Video();
export const CardType$isVideo = (value) => value instanceof Video;

export class Note extends $CustomType {}
export const CardType$Note = () => new Note();
export const CardType$isNote = (value) => value instanceof Note;

export class Book extends $CustomType {}
export const CardType$Book = () => new Book();
export const CardType$isBook = (value) => value instanceof Book;

export class Social extends $CustomType {}
export const CardType$Social = () => new Social();
export const CardType$isSocial = (value) => value instanceof Social;

export class Product extends $CustomType {}
export const CardType$Product = () => new Product();
export const CardType$isProduct = (value) => value instanceof Product;

export class Card extends $CustomType {
  constructor(id, title, blurb, source, card_type, status, tags, palette, accent, x, y) {
    super();
    this.id = id;
    this.title = title;
    this.blurb = blurb;
    this.source = source;
    this.card_type = card_type;
    this.status = status;
    this.tags = tags;
    this.palette = palette;
    this.accent = accent;
    this.x = x;
    this.y = y;
  }
}
export const Card$Card = (id, title, blurb, source, card_type, status, tags, palette, accent, x, y) =>
  new Card(id,
  title,
  blurb,
  source,
  card_type,
  status,
  tags,
  palette,
  accent,
  x,
  y);
export const Card$isCard = (value) => value instanceof Card;
export const Card$Card$id = (value) => value.id;
export const Card$Card$0 = (value) => value.id;
export const Card$Card$title = (value) => value.title;
export const Card$Card$1 = (value) => value.title;
export const Card$Card$blurb = (value) => value.blurb;
export const Card$Card$2 = (value) => value.blurb;
export const Card$Card$source = (value) => value.source;
export const Card$Card$3 = (value) => value.source;
export const Card$Card$card_type = (value) => value.card_type;
export const Card$Card$4 = (value) => value.card_type;
export const Card$Card$status = (value) => value.status;
export const Card$Card$5 = (value) => value.status;
export const Card$Card$tags = (value) => value.tags;
export const Card$Card$6 = (value) => value.tags;
export const Card$Card$palette = (value) => value.palette;
export const Card$Card$7 = (value) => value.palette;
export const Card$Card$accent = (value) => value.accent;
export const Card$Card$8 = (value) => value.accent;
export const Card$Card$x = (value) => value.x;
export const Card$Card$9 = (value) => value.x;
export const Card$Card$y = (value) => value.y;
export const Card$Card$10 = (value) => value.y;

export class Link extends $CustomType {
  constructor(source_id, target_id, shared_tag, label, weight) {
    super();
    this.source_id = source_id;
    this.target_id = target_id;
    this.shared_tag = shared_tag;
    this.label = label;
    this.weight = weight;
  }
}
export const Link$Link = (source_id, target_id, shared_tag, label, weight) =>
  new Link(source_id, target_id, shared_tag, label, weight);
export const Link$isLink = (value) => value instanceof Link;
export const Link$Link$source_id = (value) => value.source_id;
export const Link$Link$0 = (value) => value.source_id;
export const Link$Link$target_id = (value) => value.target_id;
export const Link$Link$1 = (value) => value.target_id;
export const Link$Link$shared_tag = (value) => value.shared_tag;
export const Link$Link$2 = (value) => value.shared_tag;
export const Link$Link$label = (value) => value.label;
export const Link$Link$3 = (value) => value.label;
export const Link$Link$weight = (value) => value.weight;
export const Link$Link$4 = (value) => value.weight;

export class ArchiveCard extends $CustomType {}
export const CardAction$ArchiveCard = () => new ArchiveCard();
export const CardAction$isArchiveCard = (value) => value instanceof ArchiveCard;

export class RestoreCard extends $CustomType {}
export const CardAction$RestoreCard = () => new RestoreCard();
export const CardAction$isRestoreCard = (value) => value instanceof RestoreCard;

export class MoveToTrash extends $CustomType {}
export const CardAction$MoveToTrash = () => new MoveToTrash();
export const CardAction$isMoveToTrash = (value) => value instanceof MoveToTrash;

export class RecoverToLibrary extends $CustomType {}
export const CardAction$RecoverToLibrary = () => new RecoverToLibrary();
export const CardAction$isRecoverToLibrary = (value) =>
  value instanceof RecoverToLibrary;

export class RecoverToArchive extends $CustomType {}
export const CardAction$RecoverToArchive = () => new RecoverToArchive();
export const CardAction$isRecoverToArchive = (value) =>
  value instanceof RecoverToArchive;

export class Space extends $CustomType {
  constructor(id, name, description, focus_tag, query_label) {
    super();
    this.id = id;
    this.name = name;
    this.description = description;
    this.focus_tag = focus_tag;
    this.query_label = query_label;
  }
}
export const Space$Space = (id, name, description, focus_tag, query_label) =>
  new Space(id, name, description, focus_tag, query_label);
export const Space$isSpace = (value) => value instanceof Space;
export const Space$Space$id = (value) => value.id;
export const Space$Space$0 = (value) => value.id;
export const Space$Space$name = (value) => value.name;
export const Space$Space$1 = (value) => value.name;
export const Space$Space$description = (value) => value.description;
export const Space$Space$2 = (value) => value.description;
export const Space$Space$focus_tag = (value) => value.focus_tag;
export const Space$Space$3 = (value) => value.focus_tag;
export const Space$Space$query_label = (value) => value.query_label;
export const Space$Space$4 = (value) => value.query_label;

export class Title extends $CustomType {}
export const ReviewKind$Title = () => new Title();
export const ReviewKind$isTitle = (value) => value instanceof Title;

export class Description extends $CustomType {}
export const ReviewKind$Description = () => new Description();
export const ReviewKind$isDescription = (value) => value instanceof Description;

export class Tags extends $CustomType {}
export const ReviewKind$Tags = () => new Tags();
export const ReviewKind$isTags = (value) => value instanceof Tags;

export class ReviewItem extends $CustomType {
  constructor(id, card_id, kind, current_value, proposed_value, confidence, critique) {
    super();
    this.id = id;
    this.card_id = card_id;
    this.kind = kind;
    this.current_value = current_value;
    this.proposed_value = proposed_value;
    this.confidence = confidence;
    this.critique = critique;
  }
}
export const ReviewItem$ReviewItem = (id, card_id, kind, current_value, proposed_value, confidence, critique) =>
  new ReviewItem(id,
  card_id,
  kind,
  current_value,
  proposed_value,
  confidence,
  critique);
export const ReviewItem$isReviewItem = (value) => value instanceof ReviewItem;
export const ReviewItem$ReviewItem$id = (value) => value.id;
export const ReviewItem$ReviewItem$0 = (value) => value.id;
export const ReviewItem$ReviewItem$card_id = (value) => value.card_id;
export const ReviewItem$ReviewItem$1 = (value) => value.card_id;
export const ReviewItem$ReviewItem$kind = (value) => value.kind;
export const ReviewItem$ReviewItem$2 = (value) => value.kind;
export const ReviewItem$ReviewItem$current_value = (value) =>
  value.current_value;
export const ReviewItem$ReviewItem$3 = (value) => value.current_value;
export const ReviewItem$ReviewItem$proposed_value = (value) =>
  value.proposed_value;
export const ReviewItem$ReviewItem$4 = (value) => value.proposed_value;
export const ReviewItem$ReviewItem$confidence = (value) => value.confidence;
export const ReviewItem$ReviewItem$5 = (value) => value.confidence;
export const ReviewItem$ReviewItem$critique = (value) => value.critique;
export const ReviewItem$ReviewItem$6 = (value) => value.critique;
